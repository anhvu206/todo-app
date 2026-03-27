// var ten = "Anh Vũ ";
// var tuoi = 20;
// console.log(ten + tuoi);

const arr = [1, 2, 3];
const arr1 = arr;
arr.pop();
console.log(arr1);
const nameList = [
  "Nguyễn Văn An",
  "Trần Thị Bình",
  "Lê Văn Cường",
  "Phạm Thị Dương",
  "Hoàng Minh Em",
];
const splitNames = nameList.map((full) => full.split(" "));
console.log(splitNames);
