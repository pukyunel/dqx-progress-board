// Firebase の設定
// ------------------------------------------------------------
// null のままだと「ローカル保存モード」（このブラウザだけに保存）で動きます。
// 複数人で共有するときは、Firebase コンソールの
//   プロジェクトの設定 → マイアプリ → ウェブアプリ → SDK の設定と構成（構成）
// に表示される値を下のように貼り付けてください。
//
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza....",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project",
//   storageBucket: "your-project.appspot.com",
//   messagingSenderId: "000000000000",
//   appId: "1:000000000000:web:xxxxxxxxxxxx"
// };
//
// ※ この値はWebページに公開されても問題ない種類のものです。
//   データの保護は firestore.rules（セキュリティルール）で行います。

window.FIREBASE_CONFIG = null;
