import os, json, uuid, boto3
from botocore.config import Config

br = boto3.client(
    'bedrock-agent-runtime',
    config=Config(
        connect_timeout=10,
        read_timeout=180,
        retries={
            'mode': 'standard',
            'total_max_attempts': 3
        }
    )
)


def handler(event, _):
    try:
        body = json.loads(event['body'])
        sid = body.get('sessionId') or str(uuid.uuid4())

        prompt = (
            f"User AOI (GeoJSON): {json.dumps(body['aoi'])}\n"
            f"Question: {body['text']}"
        )

        resp = br.invoke_agent(
            agentId=os.environ['SUP_ID'],
            agentAliasId=os.environ['SUP_ALIAS'],
            sessionId=sid,
            inputText=prompt
        )

        chunks = []
        for ev in resp['completion']:
            if 'chunk' in ev:
                chunks.append(ev['chunk']['bytes'].decode())

        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'sessionId': sid,
                'answer': ''.join(chunks)
            })
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': str(e)
            })
        }