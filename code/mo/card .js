function goBack(){
  window.history.back();
}

(function(){
  const radios = document.querySelectorAll('input[name="size"]');
  const unitPriceEl = document.getElementById('unitPrice');
  const totalEl = document.getElementById('total');
  const qtyEl = document.getElementById('qty');
  const inc = document.getElementById('inc');
  const dec = document.getElementById('dec');
  const addCart = document.getElementById('addCart');

  let qty = 1;

  function getSelectedPrice(){
    const checked = document.querySelector('input[name="size"]:checked');
    const parent = checked.closest('.option');
    return Number(parent.dataset.price) || 0;
  }

  function update(){
    const price = getSelectedPrice();
    unitPriceEl.textContent = 'Rs. ' + price.toLocaleString();
    totalEl.textContent = 'Rs. ' + (price * qty).toLocaleString();
    qtyEl.textContent = qty;
  }

  radios.forEach(r => r.addEventListener('change', update));
  inc.addEventListener('click', ()=>{ qty++; update(); });
  dec.addEventListener('click', ()=>{ if(qty>1){ qty--; update(); }});

  addCart.addEventListener('click', ()=>{
    const price = getSelectedPrice();
    const instr = document.getElementById('instr').value.trim();
    alert(`Added to cart:\nItem: Rasmalai\nPrice each: Rs. ${price.toLocaleString()}\nQuantity: ${qty}\nTotal: Rs. ${(price*qty).toLocaleString()}\nInstructions: ${instr || '—'}`);
  });

  // init
  update();
})();
