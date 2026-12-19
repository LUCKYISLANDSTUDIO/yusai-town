# 結彩町 | YUSAI TOWN WEB EDITION 0.7.1

LUCKY ISLAND STUDIO / © 2026

## 1. 新しいWeb版の内容

元のダウンロード版 Ver.0.7 の34エリア、住人7人、時間帯・営業時間・衣装切り替え、エレベーター、日常イベント「花を買う理由」をそのまま収録しました。画像64枚は元のデータから取り出し、再圧縮・再生成していません。

- index.html … 入口
- style.css … デザイン、スマートフォンや狭い埋め込み枠向けの調整
- game.js … 探索・住人・営業時間などの処理と画像パス
- backgrounds/ … 背景33枚（RUELLEの2場面は1枚を別々に切り出して表示）
- characters/ … キャラクター31枚
- events/flower.js … 会話イベントの題名・発生条件・台詞・ポーズ
- .nojekyll … GitHub Pagesで静的サイトとして扱うためのファイル

外部API・有料API・サーバー側プログラムは不要です。開始時には駅ホームの画像を読み込み、画像は探索や会話に合わせて読み込みます。ダイレクト移動のサムネイルは遅延読み込みです。

## 2. PCで先に試す

1. ZIPを右クリックして「すべて展開」を選択します。
2. 展開したフォルダの index.html を Edge または Chrome で開きます。
3. 駅ホームから探索してください。
4. 「花を買う理由」は日本時間の11:00〜12:00にすみれ花店1Fで発生します。

index.htmlだけを別の場所へ移動しないでください。背景やキャラクター、CSS、JavaScriptが同じフォルダ構成で揃っている必要があります。一般公開版では時間帯テストを削除し、端末の時計から求めた日本時間に連動します。KAEDEの衣装は12〜2月に自動で冬服になります。開発用のVer.0.7は別途保管してください。

## 3. GitHub Pagesで公開する（無料の公開リポジトリを使う場合）

1. PCで https://github.com/ を開いてアカウントにログインします。
2. New repository で新規リポジトリを作ります。名前の例：yusai-town 。公開設定は Public を選びます。
   無料プランで公開リポジトリを使うと、ソースファイルや画像も一般の人から閲覧・ダウンロードできるようになります。公開してよい素材であることを確認してください。
3. リポジトリの画面で Add file → Upload files を開きます（空のリポジトリなら uploading an existing file を選択）。
4. ZIPそのものではなく、展開したフォルダの中身をアップロードします。index.html、style.css、game.js、backgrounds、characters、events を必ず含め、フォルダ構成を保ちます。README.md と .nojekyll も含められます。
   index.html がリポジトリの一番上に表示されているか、アップロード後に確認します。
5. Commit changes を押します。
6. Settings → Pages を開き、Build and deployment → Source で Deploy from a branch を選びます。
7. Branch で main（または作成済みのブランチ名）、フォルダは /(root) を選び、Save します。
8. 公開が完了したら Pages に表示されるURLを開き、背景・住人・イベントが動くか確認します。
   URLの例（実際のユーザー名とリポジトリ名に置き換わります）：
   https://YOUR-USERNAME.github.io/yusai-town/

公式ガイド：
- https://docs.github.com/ja/pages/quickstart
- https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/ja/repositories/working-with-files/managing-files/adding-a-file-to-a-repository

※ 画像は参照先フォルダの名前・階層・拡張子が一致する必要があり、GitHub Pagesではファイル名の大文字小文字も区別されます。

## 4. CREATORS CAFE PARUPUNTE（Googleサイト）に組み込む

1. PCで現在のGoogleサイトを編集します。
2. ページの追加メニューから「ページ全体の埋め込み」を選び、ページ名を「結彩町」にします。
   既存のページ内で表示したい場合は「挿入」→「埋め込む」でも構いません。
3. GitHub Pagesで実際に発行されたURLを入力します。
4. プレビューでPC・スマートフォンの表示と会話操作を確認します。
5. 公開ボタンを押します。

公式ガイド：https://support.google.com/sites/answer/90569?hl=ja

埋め込みがうまく表示されない場合は、Googleサイト内に「結彩町へ遊びに行く」ボタンを置き、公開済みの結彩町URLを開く方式に切り替えられます。

## 5. 更新方法

Ver.0.7.1への更新はリポジトリのルート直下で index.html・game.js・README.md の3ファイルのみ上書きします。

GitHubの同じ場所のファイルを更新すると、公開URLはそのまま維持できます。
既存の単一HTMLのダウンロード版とは別管理し、Web版の更新前にフォルダをバックアップしてください。
画像の交換はファイル名／形式を維持するか、game.jsの画像パスを更新します。

## 6. 確認状況

- 画像64枚の元データとの完全一致を確認済み。
- JavaScriptの構文と、34エリア・営業時間・住人スケジュール・イベント全11台詞の自動動作テストを確認済み。
- 相対パスと画像の読み込み先を確認済み。
- スマートフォン向け表示ルールは調整済みですが、実機ブラウザーでの見た目、Googleサイトへの埋め込み、一般公開は未確認です。公開手順4のプレビューでお試しください。
