/* Thẻ hạ tầng, quỹ đất, dự án được dựng sẵn trong HTML (tốt cho Google).
   File này chỉ lo: bộ lọc, công cụ chấm điểm, sao chép, soạn tin nhắn và đổi giao diện. */
(function(){
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  var PROFILE = window.SITE_PROFILE || {};

  /* Bộ lọc: mỗi nhóm .filters[data-target] lọc các phần tử con có data-key */
  $$(".filters[data-target]").forEach(function(host){
    var list=$(host.getAttribute("data-target"));
    if(!list)return;
    var keys=[];
    $$("[data-key]",list).forEach(function(n){var k=n.getAttribute("data-key");if(k&&keys.indexOf(k)<0)keys.push(k)});
    var labels={};try{labels=JSON.parse(host.getAttribute("data-labels")||"{}")}catch(e){}
    if(keys.length<2){host.hidden=true;return;}
    ["*"].concat(keys).forEach(function(k,i){
      var b=document.createElement("button");b.type="button";b.className="chip";
      b.textContent=k==="*"?"Tất cả":(labels[k]||k);b.setAttribute("aria-pressed",i===0);
      b.addEventListener("click",function(){
        $$(".chip",host).forEach(function(c){c.setAttribute("aria-pressed",c===b)});
        $$("[data-key]",list).forEach(function(n){n.hidden=!(k==="*"||n.getAttribute("data-key")===k)});
      });
      host.appendChild(b);
    });
  });

  /* Chấm điểm lô đất */
  var CHECKS=[
    ["Pháp lý đầy đủ","Có sổ hoặc hợp đồng hợp lệ, đúng người đứng tên, không thế chấp hay tranh chấp."],
    ["Đã tra cứu quy hoạch","Đối chiếu bản đồ quy hoạch hiện hành, không nằm trong diện thu hồi hoặc mở đường."],
    ["Đường vào và lộ giới rõ","Biết bề rộng đường hiện tại và lộ giới theo quy hoạch."],
    ["Đã đi thực địa vào nhiều thời điểm","Xem cả ngày thường, cuối tuần, và sau mưa để thấy ngập hay kẹt xe."],
    ["So sánh giá với giao dịch thật","Có ít nhất ba giao dịch gần đây trong bán kính 1 đến 2 km."],
    ["Hạ tầng quan trọng đã có vốn và mốc","Tuyến bạn kỳ vọng đã có quyết định đầu tư, không chỉ nằm trên quy hoạch."],
    ["Có kế hoạch thanh khoản","Biết bạn sẽ bán cho ai, trong bao lâu, và có thể giữ bao lâu nếu thị trường chậm."],
    ["Vốn tự có đủ và có dự phòng","Không phụ thuộc hoàn toàn vào vay, vẫn chịu được lãi suất tăng và giữ đất lâu hơn dự kiến."]
  ];
  var VERDICTS=[
    [0,"Chưa kiểm tra gì","Bắt đầu từ pháp lý và quy hoạch. Hai mục này loại bỏ phần lớn rủi ro nặng."],
    [3,"Còn nhiều việc phải làm","Chưa nên đặt cọc. Hoàn thành các mục pháp lý, quy hoạch và thực địa trước."],
    [5,"Đang đi đúng hướng","Còn vài mục chưa chắc. Xử lý nốt các mục chưa tích trước khi xuống tiền."],
    [7,"Khá chắc chắn","Đã kiểm tra gần đầy đủ. Xem lại mục còn thiếu và quyết định theo khẩu vị rủi ro của bạn."],
    [8,"Đã làm đủ bài tập","Bạn đã kiểm tra đầy đủ. Đây vẫn là công cụ tham khảo, không thay thế tư vấn pháp lý."]
  ];
  var ch=$("#checks");
  if(ch){
    CHECKS.forEach(function(c,i){
      var l=document.createElement("label");l.className="chk";
      var inp=document.createElement("input");inp.type="checkbox";inp.id="c"+i;
      var d=document.createElement("div"),b=document.createElement("b"),s=document.createElement("span");
      b.textContent=c[0];s.textContent=c[1];d.appendChild(b);d.appendChild(s);l.appendChild(inp);l.appendChild(d);ch.appendChild(l);
    });
    var score=function(){
      var n=ch.querySelectorAll("input:checked").length;
      $("#scoreNum").textContent=n;
      $("#meter").style.width=(n/CHECKS.length*100)+"%";
      var v=VERDICTS[0];VERDICTS.forEach(function(x){if(n>=x[0])v=x});
      $("#verdict").textContent=v[1];$("#verdictText").textContent=v[2];
    };
    ch.addEventListener("change",score);score();
  }

  /* Sao chép số điện thoại, email */
  $$(".copy[data-copy]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var t=PROFILE[btn.getAttribute("data-copy")]||"";
      var orig=btn.textContent;
      var fallback=function(){
        var n=btn.parentNode.querySelector("b");
        if(n){var r=document.createRange();r.selectNodeContents(n);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}
        btn.textContent="Hãy nhấn Ctrl+C";setTimeout(function(){btn.textContent=orig},2000);
      };
      try{navigator.clipboard.writeText(t).then(function(){btn.textContent="Đã sao chép";setTimeout(function(){btn.textContent=orig},1500)},fallback)}catch(e){fallback()}
    });
  });

  /* Soạn tin nhắn (không gửi đi đâu) */
  var form=$("#leadForm");
  if(form)form.addEventListener("submit",function(e){
    e.preventDefault();
    var msg="Chào "+(PROFILE.fullName||"anh")+", mình tên là "+($("#fName").value||"[họ tên]")+
      ". Mình quan tâm: "+$("#fNeed").value+
      ". Ngân sách: "+($("#fBudget").value||"[chưa rõ]")+
      ". Ghi chú: "+($("#fNote").value||"[không có]")+".";
    var o=$("#out");o.innerHTML="";
    o.appendChild(document.createTextNode("Sao chép nội dung dưới đây rồi gửi qua Zalo hoặc email của mình:"));
    var pre=document.createElement("pre");pre.textContent=msg;o.appendChild(pre);
    var b=document.createElement("button");b.className="copy";b.type="button";b.style.marginTop="10px";b.textContent="Sao chép tin nhắn";
    b.addEventListener("click",function(){
      try{navigator.clipboard.writeText(msg).then(function(){b.textContent="Đã sao chép"},function(){b.textContent="Hãy chọn và sao chép thủ công"})}catch(x){b.textContent="Hãy chọn và sao chép thủ công"}
    });
    o.appendChild(b);
  });

  /* Đổi giao diện sáng / tối */
  var tb=$("#themeBtn");
  if(tb)tb.addEventListener("click",function(){
    var r=document.documentElement,cur=r.getAttribute("data-theme");
    if(!cur)cur=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
    r.setAttribute("data-theme",cur==="dark"?"light":"dark");
  });
})();
