# 逆張りバレンタイン

AIキャラクターとの会話を進めるStreamlit製のゲームです。

公開先：https://revalentine.streamlit.app/

## ローカル起動

```sh
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
python -m streamlit run main.py
```

`.streamlit/secrets.toml` に次を設定します。実際のAPIキーはGitへ追加しないでください。

```toml
GEMINI_API_KEY = "YOUR_API_KEY"
```

Gemini APIの利用には、Google側の利用枠・課金条件が適用されます。公開アプリのAPIキーをREADMEへ記載したり、利用者へ共有したりしないでください。

## 計測と確認

GA4は本番ホストでのみページビューを計測します。アプリの入力内容・AIの回答・URLのクエリとフラグメントは計測対象から除外しています。ローカルの動作確認では送信しません。

```sh
node test-analytics.cjs
python -m py_compile main.py analytics.py
```

JavaScriptのテストにはNode.jsが必要です。これらは計測ロジックと構文の確認であり、実際のAI応答やGA4受信の確認を代替するものではありません。

## 保守

DependabotがPython依存とGitHub Actionsを週1回確認し、更新はPRで提案します。通常更新PRはエコシステムごとに最大3件、minor/patchはまとめます。自動マージは行いません。脆弱性の修正PRは通常更新とは別に提案されます。

CodeQLでPython・JavaScriptをPR時、main更新時、週1回検査します。APIキーは検査へ渡しません。各ActionはコミットSHAに固定し、Dependabotで更新します。

requirements.txtのバージョン未固定の依存や許可範囲内の更新では、更新PRが出ない場合があります。通知の有効化だけで、実際のデプロイ環境の全依存が検証済みになるわけではありません。実行環境に合わせたバージョン固定・依存監査は別途確認が必要です。
