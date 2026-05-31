<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. フォームデータの受け取りと安全対策
    $company  = htmlspecialchars($_POST['company'], ENT_QUOTES, "UTF-8");
    $username = htmlspecialchars($_POST['username'], ENT_QUOTES, "UTF-8");
    $email    = htmlspecialchars($_POST['email'], ENT_QUOTES, "UTF-8");
    $tel      = htmlspecialchars($_POST['tel'], ENT_QUOTES, "UTF-8");
    $message  = htmlspecialchars($_POST['message'], ENT_QUOTES, "UTF-8");
    
    // セレクトボックス（サービス内容）がある場合のみ取得、無ければ「なし」
    $service  = isset($_POST['service']) ? htmlspecialchars($_POST['service'], ENT_QUOTES, "UTF-8") : "";

    // 2. メールの送信先・件名の設定（管理者向け）
    $to = "info@ambitus.jp"; 
    $subject = "【お問い合わせ】Webサイトより";
    
    // メールの本文組み立て（管理者向け）
    $body = "Webサイトからお問い合わせがありました。\n";
    $body .= "--------------------------------------------------\n\n";
    $body .= "【会社名 / 団体名】\n" . ($company ? $company : "（未入力）") . "\n\n";
    $body .= "【ご担当者名】\n" . $username . "\n\n";
    $body .= "【メールアドレス】\n" . $email . "\n\n";
    $body .= "【電話番号】\n" . ($tel ? $tel : "（未入力）") . "\n\n";
    
    if (!empty($service)) {
        $body .= "【ご希望のサービス内容】\n" . $service . "\n\n";
    }
    
    $body .= "【ご相談内容・お悩み】\n" . $message . "\n\n";
    $body .= "--------------------------------------------------\n";

    // ヘッダー設定（管理者向け）
    $headers = "From: info@ambitus.jp\r\n"; 
    $headers .= "Reply-To: " . $email . "\r\n";

    // --------------------------------------------------
    // 【追加】ユーザー向けの自動返信メールの設定（2通目）
    // --------------------------------------------------
    $reply_subject = "【受付確認】お問い合わせありがとうございました";
    
    $reply_body = $username . " 様\n\n";
    $reply_body .= "この度はお問い合わせいただき、誠にありがとうございました。\n";
    $reply_body .= "以下の内容で承りました。内容を確認の上、担当者よりご連絡いたします。\n\n";
    $reply_body .= "--------------------------------------------------\n";
    $reply_body .= "【会社名 / 団体名】\n" . ($company ? $company : "（未入力）") . "\n\n";
    $reply_body .= "【ご担当者名】\n" . $username . " 様\n\n";
    $reply_body .= "【メールアドレス】\n" . $email . "\n\n";
    $reply_body .= "【電話番号】\n" . ($tel ? $tel : "（未入力）") . "\n\n";
    if (!empty($service)) {
        $reply_body .= "【ご希望のサービス内容】\n" . $service . "\n\n";
    }
    $reply_body .= "【ご相談内容・お悩み】\n" . $message . "\n\n";
    $reply_body .= "--------------------------------------------------\n\n";
    $reply_body .= "※このメールはシステムからの自動返信です。\n";
    
    $reply_headers = "From: info@ambitus.jp\r\n";

    // 3. 両方のメール送信と画面遷移
    // 管理者宛て、ユーザー宛ての両方が成功（または最低限管理者宛てが成功）したら遷移
    if (mb_send_mail($to, $subject, $body, $headers)) {
        // 管理者宛てが成功したら、ユーザー宛てにも送信を試みる
        mb_send_mail($email, $reply_subject, $reply_body, $reply_headers);
        
        header("Location: ../thank_you.html");
        exit;
    } else {
        echo "メールの送信に失敗しました。";
    }
} else {
    echo "不正なアクセスです。";
}
?>