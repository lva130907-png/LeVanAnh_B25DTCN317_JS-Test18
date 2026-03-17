const list = [
    {id: 1, name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com", action},
    {id: 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com", action},
    {id: 3, name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com", action},
]

const tbodyList = document.querySelector("#contact-tbody")

const form = document.getElementById(contact-form);
form.addEventListener("submit", function(e) {
  e.preventDefault(); 
  
  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const email = document.getElementById("contact-email").value.trim();

});


const validate = (name,phone, email) => {
    if(name === "") {
        alert("tên không được để trống");
    } else if (name.length <2) {
        alert("Tên tối thiểu 2 ký tự")
    }
    return true;
}

const renderList = (list) => {
    let renderList = '';
    list += forEach(list => {
        renderList += `
            <tr>
                <td>${list.id}</td>
                <td>${list.name}</td>
                <td>${list.phone}</td>
                <td>${list.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>
        `
        tbodyList.innerHTML = renderList;
    })
}

renderList();

const addList = (list) => {
    e.preventDefault();
}

