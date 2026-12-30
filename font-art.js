/* Display the requested legacy-font lettering without distributing font binaries.
   The underlying text remains Unicode for accessibility and calendar downloads. */
(() => {
 const art = window.NEPALI_LETTERING;
 const mask = (source, text, title) => {
  const outer = document.createElement('span');
  outer.className = 'font-word' + (title ? ' font-title' : ' font-body');
  outer.dataset.original = text;
  if(source.family) outer.dataset.font = source.family;
  const accessible = document.createElement('span');accessible.className='sr-only';accessible.textContent=text;
  const visual = document.createElement('span');visual.className='font-mask';visual.setAttribute('aria-hidden','true');
  visual.style.setProperty('--lettering-url',`url("${source.src}")`);
  visual.style.width=source.width+'em';visual.style.height=source.height+'em';visual.style.verticalAlign=source.baseline+'em';
  if(title) {outer.style.maxWidth='100%';visual.style.maxWidth='100%';visual.style.height='auto';visual.style.aspectRatio=source.width+'/'+source.height;}
  outer.append(accessible,visual);return outer;
 };
 window.restoreNepaliLettering = () => document.querySelectorAll('.font-word').forEach(node=>node.replaceWith(document.createTextNode(node.dataset.original)));
 window.applyNepaliLettering = (root=document.body) => {
  if(!art) return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
   const p=node.parentElement;
   return p && !p.closest('script,style,noscript,.font-word') && /[\u0900-\u097f]/.test(node.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  }});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
   const fragment=document.createDocumentFragment();
   const isTitle=Boolean(node.parentElement.closest('h1,h2,h3,h4,[data-person],#secondary-names,.eyebrow,.family-label,.cover-family-label'));
   const lines=node.textContent.split(/(\n)/);
   for(const line of lines) {
    const key=line.trim();
    if(isTitle && art.title[key]) {
     fragment.append(mask(art.title[key],line,true));continue;
    }
    const pieces=line.split(/([\u0900-\u097f]+)/);
    for(const piece of pieces) {
     if(art.body[piece])fragment.append(mask(art.body[piece],piece,false));
     else if(/^[०-९]+$/.test(piece)) {for(const digit of piece) fragment.append(art.body[digit] ? mask(art.body[digit],digit,false) : document.createTextNode(digit));}
     else fragment.append(document.createTextNode(piece));
    }
   }
   node.replaceWith(fragment);
  });
 };
})();
