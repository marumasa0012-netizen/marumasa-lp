// mailto submit (simple)
(function(){
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('leadForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name')||'').toString().trim();
    const company = (data.get('company')||'').toString().trim();
    const area = (data.get('area')||'').toString().trim();
    const phone = (data.get('phone')||'').toString().trim();
    const msg = (data.get('message')||'').toString().trim();

    const subject = encodeURIComponent('【スクラップ回収】見積・相談');
    const body = encodeURIComponent(
      `お名前：${name}\n`+
      `会社名：${company}\n`+
      `市区町村：${area}\n`+
      `電話：${phone}\n\n`+
      `内容：\n${msg}\n`
    );

    // TODO: Replace with your email
    const to = 'marumasa0012@gmail.com';
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
})();
