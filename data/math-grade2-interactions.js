/* 图形题交互控件：纯前端、触屏友好。 */
(function(){
  function markup(q){
    if(q.interactionType==="grid-count") return '<div class="kk-interaction" style="margin-top:12px;padding:12px;border:1px solid #dcd8ff;border-radius:14px;background:#fff"><strong>动手探索：点选你数过的图形</strong><p style="margin:6px 0;color:#69718b;font-size:12px">逐个点亮4个小方格，并标记整个大正方形。</p><div style="display:grid;grid-template-columns:repeat(2,80px);gap:8px;justify-content:center;margin:12px"><button type="button" data-cell="0" style="height:58px">□</button><button type="button" data-cell="1" style="height:58px">□</button><button type="button" data-cell="2" style="height:58px">□</button><button type="button" data-cell="3" style="height:58px">□</button></div><button type="button" data-whole="true">＋ 标记整个大正方形</button><p data-interaction-status aria-live="polite">已标记 0 个小方格和 0 个大图形</p></div>';
    if(q.id==="G2-MATH-U-L3-C002") return '<div class="kk-interaction" style="margin-top:12px;padding:14px;border:1px solid #dcd8ff;border-radius:14px;background:#fff"><strong>路线实验室：找出不同走法</strong><p style="margin:6px 0;color:#69718b;font-size:12px">从左下角出发，每次向右或向上走一格，正好走2次向右、2次向上。试着找出不同路线。</p><div style="display:flex;gap:8px;justify-content:center;margin:12px 0"><button type="button" data-path-step="R">向右 →</button><button type="button" data-path-step="U">向上 ↑</button></div><p data-path-current aria-live="polite" style="text-align:center">当前路线：尚未开始（0 / 4步）</p><p data-path-count aria-live="polite" style="text-align:center;color:#5141c3">已发现 0 / 6 种不同路线</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" data-path-reset>重置当前路线</button><button type="button" data-path-clear>清空已发现路线</button></div></div>';
    if(q.interactionType==="shape-arrange") return '<div class="kk-interaction" style="margin-top:12px;padding:14px;border:1px solid #dcd8ff;border-radius:14px;background:#fff"><strong>动手拼一拼：拼出L形</strong><p style="margin:6px 0;color:#69718b;font-size:12px">先点选方块，再点目标位置；也可以拖动方块到目标格。请把3块方块拼成左上、右上、左下的L形。</p><div style="display:flex;gap:8px;justify-content:center;margin:12px 0"><button type="button" data-piece="0" style="width:52px;height:52px;touch-action:none">1</button><button type="button" data-piece="1" style="width:52px;height:52px;touch-action:none">2</button><button type="button" data-piece="2" style="width:52px;height:52px;touch-action:none">3</button></div><div style="display:grid;grid-template-columns:repeat(2,64px);gap:5px;justify-content:center;margin:12px auto"><button type="button" data-slot="0" aria-label="目标位置左上">＋</button><button type="button" data-slot="1" aria-label="目标位置右上">＋</button><button type="button" data-slot="2" aria-label="目标位置左下">＋</button><div aria-hidden="true" style="border:2px dashed #e5e5ed;background:#f4f4f8"></div></div><p data-puzzle-status aria-live="polite" style="text-align:center;color:#5141c3">已放入 0 / 3 块</p><button type="button" data-puzzle-reset>重新拼一次</button></div>';
    if(q.interactionType==="rotate-arrow") return '<div class="kk-interaction" style="margin-top:12px;padding:12px;border:1px solid #dcd8ff;border-radius:14px;background:#fff;text-align:center"><strong>动手探索：旋转箭头</strong><p style="margin:6px 0;color:#69718b;font-size:12px">点击按钮，让箭头顺时针旋转四分之一圈。</p><div data-rotate-display aria-live="polite" style="font-size:54px">↑</div><p data-rotate-label>当前方向：上</p><button type="button" data-rotate>顺时针旋转 90° ↻</button><button type="button" data-rotate-reset>复位</button></div>';
    return "";
  }
  function bind(q,root,onComplete){
    let completed=false;const complete=()=>{if(completed)return;completed=true;if(typeof onComplete==="function")onComplete();};
    if(q.interactionType==="grid-count"){
      const picked=new Set();let whole=false;const status=root.querySelector("[data-interaction-status]");
      const update=()=>{status.textContent="已标记 "+picked.size+" 个小方格和 "+(whole?1:0)+" 个大图形";if(picked.size===4&&whole){status.textContent+=" · 探索完成！";complete();}};
      root.querySelectorAll("[data-cell]").forEach(button=>button.addEventListener("click",()=>{const n=button.getAttribute("data-cell");if(picked.has(n)){picked.delete(n);button.setAttribute("aria-pressed","false");button.textContent="□";}else{picked.add(n);button.setAttribute("aria-pressed","true");button.textContent="✓";}update();}));
      root.querySelector("[data-whole]").addEventListener("click",()=>{whole=!whole;update();});
    }
    if(q.id==="G2-MATH-U-L3-C002"){
      let route="";const found=new Set();const current=root.querySelector("[data-path-current]"),count=root.querySelector("[data-path-count]");
      const paint=()=>{current.textContent="当前路线："+(route||"尚未开始")+"（"+route.length+" / 4步）";count.textContent="已发现 "+found.size+" / 6 种不同路线";if(found.size===6){current.textContent+=" · 探索完成！";complete();}};
      root.querySelectorAll("[data-path-step]").forEach(button=>button.addEventListener("click",()=>{if(route.length>=4)return;const next=route+button.getAttribute("data-path-step");if([...next].filter(x=>x==="R").length>2||[...next].filter(x=>x==="U").length>2){current.textContent="这一步会超出目标方格，请重试。";return;}route=next;if(route.length===4){if(route.split("R").length-1===2&&route.split("U").length-1===2)found.add(route);else{route="";}}paint();}));
      root.querySelector("[data-path-reset]").addEventListener("click",()=>{route="";paint();});
      root.querySelector("[data-path-clear]").addEventListener("click",()=>{route="";found.clear();paint();});paint();
    }
    if(q.interactionType==="shape-arrange"){
      const pieces=[...root.querySelectorAll("[data-piece]")],slots=[...root.querySelectorAll("[data-slot]")];
      const placed=[null,null,null];let selected=null;const status=root.querySelector("[data-puzzle-status]");
      const paint=()=>{slots.forEach((slot,i)=>{slot.textContent=placed[i]===null?"＋":String(placed[i]+1);});const count=placed.filter(x=>x!==null).length;status.textContent=count===3?"🎉 拼好了！三个相同的小正方形已经组成L形。":"已放入 "+count+" / 3 块";if(count===3)complete();};
      const selectPiece=id=>{selected=id;status.textContent="已选中第 "+(id+1)+" 块，请选择目标位置。";};
      const place=(slotIndex,pieceIndex)=>{if(pieceIndex===null)return;const old=placed.indexOf(pieceIndex);if(old>=0)placed[old]=null;placed[slotIndex]=pieceIndex;selected=null;paint();};
      pieces.forEach(piece=>{const id=Number(piece.getAttribute("data-piece"));piece.addEventListener("click",()=>selectPiece(id));piece.addEventListener("pointerdown",()=>selectPiece(id));});
      slots.forEach((slot,i)=>{slot.addEventListener("click",()=>place(i,selected));});
      root.addEventListener("pointerup",event=>{const hit=document.elementFromPoint(event.clientX,event.clientY);const slot=hit&&hit.closest?hit.closest("[data-slot]"):null;if(slot){const targetIndex=Number(slot.getAttribute("data-slot"));if(Number.isInteger(targetIndex))place(targetIndex,selected);}});
      root.querySelector("[data-puzzle-reset]").addEventListener("click",()=>{placed.fill(null);selected=null;paint();});paint();
    }
    if(q.interactionType==="rotate-arrow"){
      const arrows=["↑","→","↓","←"],names=["上","右","下","左"];let direction=0;const display=root.querySelector("[data-rotate-display]"),label=root.querySelector("[data-rotate-label]");const update=()=>{display.textContent=arrows[direction];label.textContent="当前方向："+names[direction];};root.querySelector("[data-rotate]").addEventListener("click",()=>{direction=(direction+1)%4;update();if(direction===1){label.textContent+=" · 探索完成！";complete();}});root.querySelector("[data-rotate-reset]").addEventListener("click",()=>{direction=0;update();});
    }
  }
  window.KK_INTERACTION_MARKUP=markup;window.KK_BIND_INTERACTION=bind;
})();