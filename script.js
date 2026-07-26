let balance = 0;
let records = [];

const addBtn = document.getElementById("addBtn");
const balanceText = document.getElementById("balance");
const list = document.getElementById("list");

addBtn.addEventListener("click", function () {

    const name = document.getElementById("name").value;
    const money = Number(document.getElementById("money").value);
    const type = document.getElementById("type").value;
if (editingItem !== null) {

    if (editingItem.oldType === "income") {
        balance -= editingItem.oldMoney;
    } else {
        balance += editingItem.oldMoney;
    }

    if (type === "income") {
        balance += money;
        editingItem.text.textContent = `💵 ${name} +${money} 元`;
    } else {
        balance -= money;
        editingItem.text.textContent = `💸 ${name} -${money} 元`;
    }

    balanceText.textContent = balance;

    editingItem = null;

    addBtn.textContent = "新增紀錄";

    document.getElementById("name").value = "";
    document.getElementById("money").value = "";

    return;
}
    if (name === "" || money <= 0) {
        alert("請輸入正確資料！");
        return;
    }

    if (type === "income") {
        balance += money;
    } else {
        balance -= money;
    }

    balanceText.textContent = balance;

const li = document.createElement("li");

const text = document.createElement("span");

if (type === "income") {
    text.textContent = `💵 ${name} +${money} 元`;
} else {
    text.textContent = `💸 ${name} -${money} 元`;
}

const editBtn = document.createElement("button");
editBtn.textContent = "✏️ 編輯";

editBtn.addEventListener("click", function () {

    document.getElementById("name").value = name;
    document.getElementById("money").value = money;
    document.getElementById("type").value = type;

    editingItem = {
        li,
        text,
        oldMoney: money,
        oldType: type
    };

    addBtn.textContent = "更新紀錄";

});

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "🗑️ 刪除";

li.appendChild(text);
li.appendChild(editBtn);
li.appendChild(deleteBtn);

deleteBtn.addEventListener("click", function () {

    if (type === "income") {
        balance -= money;
    } else {
        balance += money;
    }

    balanceText.textContent = balance;

    li.remove();

});
list.appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("money").value = "";

});
let editingItem = null;

function saveData(){

    localStorage.setItem(
        "records",
        JSON.stringify(records)
    );

}

function loadData(){

    const data = localStorage.getItem("records");

    if(data){

        records = JSON.parse(data);

    }

}
loadData();