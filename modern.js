// Interface additions keep the original editor and project format intact.
(() => {
  const icons={select:'↖',hand:'✥',rect:'▣',poly:'⬡',wall:'▰',door:'◰',window:'⊞',label:'T',erase:'⌫',pipe:'⌁',inspection:'⊡'};
  document.querySelectorAll('[data-tool]').forEach(button=>{
    button.querySelector('b').textContent=icons[button.dataset.tool]||'+';
    button.title=button.textContent.trim();
  });
  const labels={toggleMenu:'☰',undoBtn:'↶',redoBtn:'↷',zoomFit:'⊡',previewBtn:'◈ 3D',pngBtn:'Exportar PNG',saveBtn:'Salvar',importBtn:'Abrir'};
  Object.entries(labels).forEach(([id,label])=>{document.getElementById(id).textContent=label;});
  document.querySelector('.brand .logo').textContent='⌂';
  document.querySelector('.brand .logo').setAttribute('aria-hidden','true');
  document.querySelector('.brand small').textContent='8.1';
  // Illustrated shortcuts share one local transparent PNG atlas.
  const illustration=(index,className='')=>{
    const span=document.createElement('span');
    span.className='product-art art-'+index+' '+className;
    span.setAttribute('aria-hidden','true');
    return span;
  };
  const toolArt={wall:0,door:1,window:2,passage:3,rect:4,poly:5};
  document.querySelectorAll('[data-tool]').forEach(control=>{
    if(toolArt[control.dataset.tool]!==undefined){
      control.querySelector('b').replaceWith(illustration(toolArt[control.dataset.tool],'tool-art dedicated-tool-art'));
    }
  });
  for(const [id,index] of [['furnBtn',3],['previewBtn',4],['importBtn',5],['saveBtn',5]]){
    const control=document.getElementById(id);
    control.prepend(illustration(index,'button-art'));
  }
  document.querySelector('.brand .logo').replaceChildren(illustration(0,'brand-art'));
  const hub=document.createElement('dialog');hub.className='project-hub';hub.setAttribute('aria-labelledby','hubTitle');
  hub.innerHTML=`<div class="hub-shell">
    <header class="hub-header"><div class="hub-brand"><span class="hub-mark"></span><span>Planta<span class="brand-highlight">Fácil</span><small>ESTÚDIO DE PLANTAS</small></span></div><button class="btn hub-resume" type="button">Voltar ao editor <span aria-hidden="true">↗</span></button></header>
    <section class="hub-intro"><span class="hub-eyebrow">DA IDEIA AO SEU ESPAÇO</span><h1 id="hubTitle">Sua próxima ideia<br>começa com uma <em>planta.</em></h1><p>Desenhe, organize os ambientes e explore cada detalhe em 3D.</p></section>
    <section class="hub-project" aria-label="Projeto em edição"><div><span class="hub-project-label">NA SUA MESA DE PROJETO</span><h2 class="hub-project-name"></h2><p class="hub-project-detail"></p></div><div class="hub-project-actions"><button class="btn danger hub-delete" type="button">Excluir projeto</button><button class="btn primary hub-continue" type="button">Continuar projeto <span aria-hidden="true">→</span></button></div></section>
    <section class="hub-empty" hidden aria-label="Nenhum projeto"><div><h2>Nenhum projeto salvo</h2><p>Crie uma nova planta ou abra um arquivo JSON para começar.</p></div><button class="btn primary hub-create" type="button">Criar nova planta</button></section>
    <section class="hub-shortcuts" aria-labelledby="shortcutTitle"><div class="hub-section-heading"><h2 id="shortcutTitle">Dê forma às suas ideias</h2><span>O que vamos criar hoje?</span></div><div class="shortcut-grid"></div></section>
    <footer class="hub-footer"><span>Feito para planejar com liberdade.</span><span>Projetos no seu navegador · Exporte JSON para guardar</span></footer>
  </div>`;
  document.body.append(hub);hub.querySelector('.hub-mark').append(illustration(0));
  const shortcuts=[
    {title:'Nova planta',description:'Uma folha em branco para um novo começo.',badge:'Criar projeto',art:0,tone:'jade',id:'newBtn'},
    {title:'Desenhar ambientes',description:'Crie os cômodos e encontre o melhor espaço.',badge:'Editor 2D',art:1,tone:'blue',tool:'rect'},
    {title:'Portas e janelas',description:'Conecte ambientes e deixe a luz entrar.',badge:'Construir',art:2,tone:'teal',tool:'door'},
    {title:'Mobiliar espaços',description:'Experimente a disposição dos seus móveis.',badge:'Decorar',art:3,tone:'violet',id:'furnBtn'},
    {title:'Explorar em 3D',description:'Veja sua ideia ganhar uma nova dimensão.',badge:'Visualizar',art:4,tone:'amber',id:'previewBtn'},
    {title:'Abrir projeto',description:'Importe seu arquivo JSON e siga de onde parou.',badge:'Importar JSON',art:5,tone:'slate',id:'importBtn'}
  ];
  for(const shortcut of shortcuts){
    const card=document.createElement('button');card.type='button';card.className='shortcut-card tone-'+shortcut.tone;
    const copy=document.createElement('span');copy.className='shortcut-copy';
    const title=document.createElement('strong');title.textContent=shortcut.title;
    const description=document.createElement('span');description.className='shortcut-description';description.textContent=shortcut.description;
    const badge=document.createElement('span');badge.className='shortcut-badge';badge.textContent=shortcut.badge;
    copy.append(title,description,badge);card.append(copy,illustration(shortcut.art,'shortcut-art'));
    card.onclick=()=>{hub.close();if(shortcut.tool)document.querySelector('[data-tool="'+shortcut.tool+'"]').click();else document.getElementById(shortcut.id).click();};
    hub.querySelector('.shortcut-grid').append(card);
  }
  const updateHub=()=>{
    const exists=window.plantaHasProject();
    hub.querySelector('.hub-project').hidden=!exists;
    hub.querySelector('.hub-empty').hidden=exists;
    hub.querySelector('.hub-project-name').textContent=document.getElementById('projectName').value||'Minha planta';
    hub.querySelector('.hub-project-detail').textContent=document.getElementById('floorPicker').selectedOptions[0].textContent+' · '+(document.querySelector('#areasSummary>strong')?.textContent||'Pronto para desenhar');
  };
  hub.querySelector('.hub-create').onclick=()=>{hub.close();document.getElementById('newBtn').click();};
  hub.querySelector('.hub-delete').onclick=()=>document.getElementById('deleteProjectBtn').click();
  window.addEventListener('planta:project-deleted',updateHub);
  hub.querySelectorAll('.hub-resume,.hub-continue').forEach(control=>control.onclick=()=>hub.close());
  const home=document.createElement('button');home.className='btn home-button';home.type='button';home.textContent='Início';home.setAttribute('aria-haspopup','dialog');home.onclick=()=>{updateHub();hub.showModal();};
  document.querySelector('.top .brand').after(home);
  // The dashboard is the entry screen; closing it never resets the drawing.
  updateHub();hub.showModal();
  const wrap=document.getElementById('canvasWrap');
  const caption=document.createElement('div');caption.className='workspace-label';caption.textContent='Seu espaço, suas ideias';wrap.append(caption);
  const properties=document.getElementById('rightBar');
  const button=document.createElement('button');button.className='btn mobile-properties';button.textContent='Propriedades';button.setAttribute('aria-expanded','false');
  const toggleProperties=()=>{const open=properties.classList.toggle('show');button.setAttribute('aria-expanded',String(open));if(open)document.getElementById('leftBar').classList.remove('show');};
  button.onclick=toggleProperties;wrap.append(button);
  const close=document.createElement('button');close.className='btn panel-close';close.textContent='×';close.setAttribute('aria-label','Fechar propriedades');close.onclick=toggleProperties;properties.querySelector('.side-title').append(close);
  document.getElementById('toggleMenu').addEventListener('click',()=>{properties.classList.remove('show');button.setAttribute('aria-expanded','false');});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&properties.classList.contains('show'))toggleProperties();if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='s'){event.preventDefault();document.getElementById('saveBtn').click();}});
  document.querySelectorAll('button').forEach(b=>{if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.title||b.textContent.trim());});
})();
