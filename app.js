function calculateBill() {

  let units = document.getElementById("units").value;

  let bill = 0;

  if(units <= 100){
    bill = units * 12;
  }
  else if(units <= 200){
    bill = units * 15;
  }
  else if(units <= 300){
    bill = units * 18;
  }
  else{
    bill = units * 22;
  }

  document.getElementById("billAmount").innerHTML =
    "Your Bill: Rs " + bill;
}