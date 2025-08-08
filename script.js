let price = 1.87;
let cid = [
  ['PENNY', 1.01],
  ['NICKEL', 2.05],
  ['DIME', 3.1],
  ['QUARTER', 4.25],
  ['ONE', 90],
  ['FIVE', 55],
  ['TEN', 20],
  ['TWENTY', 60],
  ['HUNDRED', 100]
];


updateDrawer(cid);
function updateDrawer(array){
  const cashInDrawer=document.getElementById('cash-in-drawer');
  cashInDrawer.innerHTML='';
  for(let i=0;i<array.length; i++){
    const newElement=document.createElement('p');
    newElement.innerText=`${array[i][0]}: $${array[i][1]}`
    cashInDrawer.appendChild(newElement)
  }
}

document.getElementById('form').addEventListener('submit',(e)=>{
  e.preventDefault();

  const changeDue=document.getElementById('change-due');

  const cashAmount = Number(document.getElementById('cash').value);
  const cidCopy=JSON.parse(JSON.stringify(cid));
  let changeArr=[];

  if(cashAmount < price){
    alert('Customer does not have enough money to purchase the item')
    return;
  }

let change=parseFloat(((cashAmount-price).toFixed(2)));
console.log(change)

  if(change === 0){
    changeDue.textContent='No change due - customer paid with exact cash';
    return;
  }

const changeChecker=(category, index)=>{
    let used=0;
    if(cid[index][1]!== 0){
    while(change >=category && cid[index][1]!== 0){
      change=parseFloat((change-category).toFixed(2))
      cid[index][1]=parseFloat((cid[index][1]-category).toFixed(2))
      used=parseFloat((used+category).toFixed(2));
    }
  }
  if(used ===0){return};
  changeArr.push(`${cid[index][0]}: $${used}`)
}

  changeChecker(100, 8);
  console.log(change)
  changeChecker(20, 7);
  console.log(change)
  changeChecker(10, 6);
  console.log(change)
  changeChecker(5, 5);
  console.log(change)
  changeChecker(1, 4);
  console.log(change)
  changeChecker(0.25, 3);
  console.log(change)
  changeChecker(0.1, 2);
  console.log(change)
  changeChecker(0.05, 1);
  console.log(change)
  changeChecker(0.01, 0);
  console.log(change)
  console.log(changeArr)

let status='';
  if(change !==0){
    status='INSUFFICIENT_FUNDS';
    changeDue.textContent=`Status: ${status}`;
    cid=cidCopy;
  }else if(change ===0){
    const left=cid.map(item => item[1]).reduce((acc, e)=>acc+e, 0)
    if(left===0){
      status='CLOSED';
      updateChangeDue();
    }else{
      status='OPEN';
      updateChangeDue();
    }
  }
  updateDrawer(cid);

  function updateChangeDue(){
    changeDue.textContent=`Status: ${status}`;
    for(let i=0;i<changeArr.length;i++){
      changeDue.textContent+=` ${changeArr[i]}`
    }
  }
})