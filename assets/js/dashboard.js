(() => {
  const page=document.body.dataset.page;
  const $$=(s,scope=document)=>[...scope.querySelectorAll(s)];
  if(!page.startsWith('student-')&&!page.startsWith('admin-'))return;
  const U=window.MISE_UTILS;
  $$('[data-save-recipe]').forEach(b=>b.addEventListener('click',()=>{const saved=b.dataset.saved==='1';b.dataset.saved=saved?'0':'1';b.textContent=saved?'Save recipe':'Saved';U.toast(saved?'Removed from saved recipes.':'Added to your saved recipes.');}));
})();
