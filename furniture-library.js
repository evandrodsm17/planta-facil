// Visual furniture picker; insertion uses the editor's existing placement tool.
(() => {
  const catalog=window.FURNITURE_ART.catalog;
  const trigger=document.getElementById('furnBtn');
  const place=trigger.onclick;
  const dialog=document.createElement('dialog');
  dialog.className='furniture-library';
  dialog.setAttribute('aria-labelledby','furnitureLibraryTitle');
  dialog.innerHTML='<header><div><h2 id="furnitureLibraryTitle">Mobiliar ambientes</h2><p>Escolha um móvel e clique na planta para posicioná-lo.</p></div><button class="btn" type="button" aria-label="Fechar biblioteca">Fechar</button></header><div class="furniture-grid"></div><p class="help">Medidas iniciais sugeridas. Ajuste largura, profundidade e rotação no painel Propriedades.</p>';
  dialog.querySelector('button').onclick=()=>dialog.close();
  catalog.forEach(item=>{
    const button=document.createElement('button');
    button.type='button';button.className='furniture-card';
    const art=document.createElement('span');art.className='furniture-thumbnail';art.setAttribute('aria-hidden','true');
    art.style.backgroundPosition=`${item.index%4*100/3}% ${Math.floor(item.index/4)*50}%`;
    const label=document.createElement('strong');label.textContent=item.kind;
    const size=document.createElement('small');size.textContent=`${item.w.toLocaleString('pt-BR')} × ${item.h.toLocaleString('pt-BR')} m`;
    button.append(art,label,size);button.onclick=()=>{window.furnitureChoice=item;dialog.close();place.call(trigger);};
    dialog.querySelector('.furniture-grid').append(button);
  });
  document.body.append(dialog);
  trigger.onclick=()=>dialog.showModal();
})();
