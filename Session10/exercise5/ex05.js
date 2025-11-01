let usd;
do {
  usd = Number(prompt("Nhập số tiền USD: "));
  if (usd <= 0 || isNaN(usd)) {
    alert("Vui lòng nhập lại!");
    usd = null;
  } else {
    let vnd = usd * 25000;
    console.log(usd + ` USD = ` + vnd + " VNĐ");
  }
} while (usd === null);
