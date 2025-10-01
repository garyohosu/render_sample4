# Goal
Flask アプリを一から作成し、Render にデプロイできる状態にする。  
ルート `/` にフォームを表示し、ユーザーが名前を入力すると `/greet` ページで「こんにちは、<名前>さん！」と返す。  
さらに `static/style.css` と `static/script.js` を追加して、デザインと簡単な動きをつける。  

# Steps
1. 空のリポジトリに Flask プロジェクトを初期化する。
2. 必要なファイルをすべて作成する：
   - `app.py`
   - `requirements.txt`
   - `Procfile`
   - `templates/index.html`
   - `templates/greet.html`
   - `static/style.css`
   - `static/script.js`
3. git にコミットして GitHub に push する。
4. Render で自動ビルド & デプロイが行われ、ブラウザで動作を確認する。

# Files to Create

## app.py
```python
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def index():
    return render_template("index.html")

@app.route("/greet", methods=["POST"])
def greet():
    name = request.form.get("name", "名無し")
    return render_template("greet.html", name=name)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
```

## requirements.txt
```
Flask==3.0.0
gunicorn
```

## Procfile
```
web: gunicorn app:app
```

## templates/index.html
```html
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>フォーム入力 + CSS/JS</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
    <script src="{{ url_for('static', filename='script.js') }}" defer></script>
</head>
<body>
    <h1>名前を入力してください</h1>
    <form action="/greet" method="post">
        <input type="text" name="name" id="nameInput" placeholder="名前を入力">
        <button type="submit">送信</button>
    </form>
    <p id="preview"></p>
</body>
</html>
```

## templates/greet.html
```html
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>挨拶ページ</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
</head>
<body>
    <h1>こんにちは、{{ name }}さん！</h1>
    <p><a href="/">戻る</a></p>
</body>
</html>
```

## static/style.css
```css
body {
    font-family: sans-serif;
    background-color: #f2f2f2;
    text-align: center;
    padding: 2em;
}

h1 {
    color: #2c3e50;
}

input {
    padding: 8px;
    font-size: 16px;
}

button {
    padding: 8px 16px;
    font-size: 16px;
    background-color: #3498db;
    color: white;
    border: none;
    cursor: pointer;
}

button:hover {
    background-color: #2980b9;
}
```

## static/script.js
```javascript
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("nameInput");
    const preview = document.getElementById("preview");

    input.addEventListener("input", () => {
        if (input.value) {
            preview.textContent = `入力中: ${input.value}`;
        } else {
            preview.textContent = "";
        }
    });
});
```

# Git Commands
```bash
git init
git add .
git commit -m "Initial Flask app with CSS and JS"
git branch -M main
git remote add origin git@github.com:<USERNAME>/<REPO>.git
git push -u origin main
```

# Expected Result
Render がリポジトリを自動ビルドし、  
ブラウザで `https://<your-app>.onrender.com/` を開くと以下の動作をする：  

1. `/` にフォームが表示される（CSSでスタイル適用）  
2. 入力中に JavaScript がリアルタイムで「入力中: 〇〇」と下に表示される  
3. 送信すると `/greet` に移動して「こんにちは、〇〇さん！」が表示される

