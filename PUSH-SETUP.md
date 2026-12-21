# プッシュ通知の設定手順（v5.1.0）

サイト側（🔔ボタン・`firebase-messaging-sw.js`）は実装済みです。
通知を「自動で」送るために、Supabase 側で次の4つを行います。**所要 15〜20 分**。

## 1. サービスアカウント鍵をつくる（Firebase）

1. Firebase コンソール → 左上の歯車 → **プロジェクトの設定** → **サービス アカウント**
2. **新しい秘密鍵を生成** → JSON ファイルがダウンロードされる
3. ⚠️ この JSON は「通知を送れる鍵」です。**GitHub・サイト・チャットには絶対に載せない**でください。

> 「Firebase Cloud Messaging API (V1)」は新しいプロジェクトなら最初から有効です。
> エラーが出たら Google Cloud コンソール → API とサービス で有効化してください。

## 2. 合言葉を決める

英数字20文字以上のランダムな文字列を1つ決めます（例：パスワード生成ツールで作る）。
**手順3の SQL**と**手順4の Secrets**の両方に、同じものを使います。

## 3. Supabase の SQL を実行する

1. Supabase → **SQL Editor** → New query
2. `supabase/push-setup.sql` の中身を貼る
3. `ここを合言葉に書き換える` を **4か所とも**、手順2の合言葉に置き換える
4. **Run**
   - `schema supabase_functions does not exist` と出たら：
     Integrations → **Database Webhooks** を開いて **Enable** → もう一度 Run

これで「通知をオンにした端末のID置き場（`push_fids`）」と、
「お知らせ・課題・範囲表・日程が**新しく追加された瞬間**に関数を呼ぶ仕組み」ができます。
（編集・削除では通知は飛びません。）

## 4. Edge Function を置く

1. Supabase → **Edge Functions** → **Secrets**（または Settings）に2つ追加
   - `FCM_SERVICE_ACCOUNT` … 手順1でダウンロードした JSON の **全文**をそのまま貼る
   - `PUSH_WEBHOOK_SECRET` … 手順2の合言葉
2. **Edge Functions** → **Deploy a new function**（Via Editor）
   - 名前：`send-push`
   - 中身：`supabase/functions/send-push/index.ts` を貼る → **Deploy**
3. 作った `send-push` の設定で **「Verify JWT」を OFF** にする
   （データベースのトリガーはログイン情報を持たず、代わりに合言葉で確認するため）

CLI を使う場合：`supabase functions deploy send-push --no-verify-jwt`

## 5. 動作確認

1. GitHub に今回のファイルを全部上げる（`firebase-messaging-sw.js`・`icons/`・`manifest.webmanifest` を含む）
2. パソコンの Chrome で `https://sirius-tool.github.io/tknavi/` を開く → **🔔 通知** → 許可
   - `F12 → Application → Service Workers` に `firebase-messaging-sw.js` が出る
   - Supabase の Table Editor で `push_fids` に1行増える
3. 管理画面から **お知らせを1件追加** → 数秒で通知が届く
4. 届かないとき：Supabase → Edge Functions → `send-push` → **Logs**
   - `unauthorized` … 合言葉が SQL と Secrets で違う
   - `token error` … `FCM_SERVICE_ACCOUNT` の貼り間違い
   - `fatal` に 403 … Firebase 側で FCM API (V1) が無効、または権限不足
   - ログが何も出ない … トリガー未作成／Verify JWT が ON のまま

## 6. iPhone

iOS 16.4 以降で、サイトを **ホーム画面に追加** → そのアイコンから開いて 🔔 を押す。
（Safari のタブのままでは通知を受け取れません。ボタンを押すと案内が出ます。）

## 通知される内容

| 追加されたもの | 通知の例 |
|---|---|
| お知らせ | 📢 重要 ／ 明日は短縮授業です |
| 課題 | 📝 新しい課題（数学） ／ ワーク p.20〜30　提出期限 12/25 |
| 範囲表 | 📄 範囲表が追加されました ／ 学年末考査　1年 範囲表 |
| 日程 | 📅 日程が追加されました ／ 考査　学年末考査（2/10） |

文面を変えたいときは `index.ts` の `build()` を編集します。

## 通知を止めたくなったら

- 利用者：ヘッダーの **🔔 通知オン** → 「オフにする」
- 全体：Supabase の SQL Editor で `drop trigger push_on_news on public.news;`（tasks / ranges / events も同様）
