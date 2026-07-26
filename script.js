let balance = 0;
// =======================
// 記帳資料
// =======================
let records = [];
let editingId = null;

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

// 新增一筆資料
const record = {
    id: Date.now(),
    name: name,
    money: money,
    type: type
};

records.push(record);

saveData();

renderRecords();

document.getElementById("name").value = "";
document.getElementById("money").value = "";

});
let editingItem = null;

// =======================
// 儲存資料
// =======================
function saveData() {
    localStorage.setItem("records", JSON.stringify(records));
}

// =======================
// 讀取資料
// =======================
function loadData() {

    const data = localStorage.getItem("records");

    if (data) {
        records = JSON.parse(data);
    }

    renderRecords();
}
// =======================
// 更新餘額
// =======================
function updateBalance() {

    let balance = 0;

    records.forEach(record => {

        if (record.type === "income") {
            balance += record.money;
        } else {
            balance -= record.money;
        }

    });

    document.getElementById("balance").textContent =
        "目前餘額：" + balance + " 元";

}
loadData();
// =======================
// 重新繪製畫面
// =======================
function renderRecords() {

    const list = document.getElementById("recordList");

    list.innerHTML = "";

    records.forEach(record => {

const li = document.createElement("li");

// 文字
const text = document.createElement("span");
text.textContent =
    `${record.type === "income" ? "💰" : "💸"} ${record.name} - ${record.money} 元`;

// 編輯按鈕
const editBtn = document.createElement("button");
editBtn.textContent = "✏️";

// 刪除按鈕
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "🗑️";

// 編輯事件（先保留）
editBtn.addEventListener("click", function () {
    alert("下一個 Part 會完成編輯功能");
});

// 刪除事件
deleteBtn.addEventListener("click", function () {

    records = records.filter(item => item.id !== record.id);

    saveData();

    renderRecords();

});

// 加到 li
li.appendChild(text);
li.appendChild(editBtn);
li.appendChild(deleteBtn);

// 加到列表
list.appendChild(li);

    });

    updateBalance();

}