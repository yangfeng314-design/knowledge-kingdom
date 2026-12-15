/* 图形题交互控件：纯前端、触屏友好；不改变原题的选择题评分流程。 */
(function(){
  function markup(q){
    if(q.interactionType==="grid-count"){
      return '<div class="kk-interaction" style="margin-top:12px;padding:12px;border:1px solid #dcd8ff;border-radius:14px;background:#fff"><strong>动手探索：点选你数过的图形</strong><p style="margin:6px 0;color:#69718b;font-size:12px">可以逐个点亮4个小方格，并单独标记整个大正方形。点选只用于辅助观察。</p><div class="kk-grid-picks" style="display:grid;grid-template-columns:repeat(2,minmax(70px,90px));gap:8px;justify-content:center;margin:12px"><button type="button" data-cell="0" aria-pressed="false" style="height:58px;border:2px solid #8d82e8;border-radius:9px;background:#f0eeff;font-size:20px">□</button><button type="button" data-cell="1" aria-pressed="false" style="height:58px;border:2px solid #8d82e8;border-radius:9px;background:#f0eeff;font-size:20px">□</button><button type="button" data-cell="2" aria-pressed="false" style="height:58px;border:2px solid #8d82e8;border-radius:9px;background:#f0eeff;font-size:20px">□</button><button type="button" data-cell="3" aria-pressed="false" style="height:58px;border:2px solid #8d82e8;border-radius:9px;background:#f0eeff;font-size:20px">□</button></div><button type="button" data-whole="true" aria-pressed="false" style="display:block;margin:0 auto;padding:9px 14px;border:1px solid #8d82e8;border-radius:10px;background:#f7f5ff;color:#5141c3">＋ 标记整个大正方形</button><p data-interaction-status aria-live="polite" style="margin:9px 0 0;text-align:center;font-size:13px;color:#5141c3">已标记 0 个小方格和 0 个大图形</p></div>';
    }
    if(q.interactionType==="rotate-arrow"){
      return '<div class="kk-interaction" style="margin-top:12px;padding:12px;border:1px solid #dcd8ff;border-radius:14px;background:#fff;text-align:center"><strong>动手探索：旋转箭头</strong><p style="margin:6px 0;color:#69718b;font-size:12px">点击按钮，让箭头顺时针旋转四分之一圈。</p><div data-rotate-display aria-live="polite" style="font-size:54px;line-height:1.3;color:#6758d8">↑</div><p data-rotate-label style="margin:4px 0 10px;color:#5141c3">当前方向：上</p><button type="button" data-rotate style="padding:10px 16px;border:0;border-radius:10px;background:#6858d9;color:white;font-weight:700">顺时针旋转 90° ↻</button><button type="button" data-rotate-reset style="margin-left:8px;padding:10px 14px;border:1px solid #dcd8ff;border-radius:10px;background:#f7f5ff;color:#5141c3">复位</button></div>';
    }
    return "";
  }
  function bind(q,root){
    if(q.interactionType==="grid-count"){
      const picked=new Set();let whole=false;
      const status=root.querySelector("[data-interaction-status]");
      const update=()=>{status.textContent="已标记 "+picked.size+" 个小方格和 "+(whole?1:0)+" 个大图形";};
      root.querySelectorAll("[data-cell]").forEach(button=>button.addEventListener("click",()=>{
        const n=button.getAttribute("data-cell");
        if(picked.has(n)){picked.delete(n);button.setAttribute("aria-pressed","false");button.style.background="#f0eeff";button.textContent="□";}
        else{picked.add(n);button.setAttribute("aria-pressed","true");button.style.background="#dff6ea";button.textContent="✓";}
        update();
      }));
      const wholeButton=root.querySelector("[data-whole]");
      wholeButton.addEventListener("click",()=>{whole=!whole;wholeButton.setAttribute("aria-pressed",String(whole));wholeButton.textContent=whole?"✓ 已标记整个大正方形":"＋ 标记整个大正方形";update();});
    }
    if(q.interactionType==="rotate-arrow"){
      const arrows=["↑","→","↓","←"],names=["上","右","下","左"];let direction=0;
      const display=root.querySelector("[data-rotate-display]"),label=root.querySelector("[data-rotate-label]");
      const update=()=>{display.textContent=arrows[direction];label.textContent="当前方向："+names[direction];};
      root.querySelector("[data-rotate]").addEventListener("click",()=>{direction=(direction+1)%4;update();});
      root.querySelector("[data-rotate-reset]").addEventListener("click",()=>{direction=0;update();});
    }
  }
  window.KK_INTERACTION_MARKUP=markup;
  window.KK_BIND_INTERACTION=bind;
})();