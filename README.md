# IgxGrid および IgxPaginator – 日本語にローカライズする [2026年版]

Ignite UI for Angular の `IgxGrid` と `IgxPaginator` を、`igniteui-angular-i18n` パッケージを使って日本語で表示するサンプルです。

`IgxGrid` や `IgxPaginator` は、既定では英語で表示されます。`igniteui-angular-i18n` パッケージには、各言語のリソース文字列が収録されています。このうち日本語のリソース文字列 `IgxResourceStringsJA` を `registerI18n` 関数で登録し、表示言語を "ja" にすると、アプリケーション内の Ignite UI コンポーネントがまとめて日本語で表示されます。コンポーネントごとにリソース文字列を設定する必要はありません。

詳しい解説は、KB 記事「[IgxGrid および IgxPaginator – 日本語にローカライズする [2026年版]](https://kb.jp.infragistics.com/?p=19045)」を参照してください。

## ポイント

- [src/main.ts](src/main.ts) では、アプリケーションの起動前に `registerI18n(IgxResourceStringsJA, 'ja')` を呼び出して、日本語のリソース文字列を "ja" として登録しています。日本語で表示するには、この登録が必須です。
- 表示に使われる言語は、まず、ページの `<html>` 要素の `lang` 属性で決まります。[src/index.html](src/index.html) で `lang="ja"` と書いておけば、登録した日本語の文字列で表示されます。
- このサンプルでは、`index.html` の `lang` 属性は "en" のままにして、[src/main.ts](src/main.ts) で `setCurrentI18n('ja')` を呼び出し、コードから表示言語を "ja" に設定しています。
- [src/app/app.config.ts](src/app/app.config.ts) では、`provideIgniteIntl()` をプロバイダーに追加しています。これで、日付や数値の書式設定に、Angular 標準の仕組みではなくブラウザーの `Intl` が使われます。これを追加しないと、表示言語を "ja" にしたときに、数値の列の書式設定で Angular の日本語のロケールデータが見つからずにエラー (NG0701) になり、グリッドが正しく表示されません。
- [src/app/home/home.html](src/app/home/home.html) では、Excel スタイル フィルターを有効にした `IgxGrid` に `IgxPaginator` を配置しています。日本語化のために、これらのコンポーネント側で設定することはありません。
- 日本語化する前の状態は、2 つ目のコミットで確認できます。3 つ目のコミットが、日本語化する変更です。

## 実行方法

Node.js (バージョン 22.22.3 以降の 22.x、24.15.0 以降の 24.x、または 26 以降) をインストールした環境で、次のコマンドを実行します。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
