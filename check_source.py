import asyncio
import sys


async def main():
    try:
        # 프로젝트 경로 추가
        sys.path.insert(0, "/home/icar/projects/open-notebook")

        from open_notebook.database.repository import repo_query

        print("🔍 Source table 스키마 확인 중...")
        result = await repo_query("INFO FOR TABLE source;")

        print("✅ Source table 정보:")
        import json

        print(json.dumps(result, indent=2, default=str))

        # source_type 필드 확인
        if result:
            fields = result[0].get("fields", {})
            if "source_type" in fields:
                print("\n✅ source_type 필드가 있습니다!")
            else:
                print("\n❌ source_type 필드가 없습니다!")
                print("필드 목록:", list(fields.keys()))

    except Exception as e:
        print(f"❌ 에러: {e}")
        import traceback

        traceback.print_exc()


asyncio.run(main())
