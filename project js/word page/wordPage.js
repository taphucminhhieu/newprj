let word =[
    {word:"Cat" , meaning:"mèo" ,category:"con vật",action:""},
    {word:"Dog" , meaning:"chó" ,category:"con vật",action:""}
]

let editWord = document.getElementById("editWord");

let inputWord = document.getElementById("edit-Word");
let inputMeaning = document.getElementById("edit-Meaning");
let inputCategory = document.getElementById("edit-Category");




if (!localStorage.getItem("listWord")) {
    localStorage.setItem("listWord", JSON.stringify(word));
}
let cardtbody = document.getElementById("tbody")
//in từ bằng render ra màn
let render =() => {
      cardtbody.innerHTML = "";
    word=JSON.parse(localStorage.getItem("listWord")) || word;

    word.forEach((el,index)=>{
        let creatTr =document.createElement("tr")
        creatTr.innerHTML=`
        <td>${el.word}</td>
        <td>${el.meaning}</td>
        <td>${el.category}</td>
        <td>${el.action}
        <button onclick="handleEdit(${index})">EDIT</button>
        <button onclick="handleDelete(${index})">DELETE</button>
        </td>
        `
        cardtbody.appendChild(creatTr)

    });
};
render();

//updater
//hiện trang cật nhập từ
let CurrentIndex = -1;//index hiện đang ko có gì
let updatebutton =document.getElementById("btn-update")
updatebutton.addEventListener("click",function handleUpdate(index){
    let data = JSON.parse(localStorage.getItem("listWord"));
    
    let updateForm = document.getElementById("update")
    let inputWord = document.getElementById("word")
    let inputMeaning = document.getElementById("meaning")
    let inputCategory = document.getElementById("category")
    
    let updateWords ={
        word: inputWord.value,
        meaning:inputMeaning.value,
        category:inputCategory.value,
    };
    data[CurrentIndex]=updateWords //dùng để check vị trí từ
    
    localStorage.setItem("listWord", JSON.stringify(data));

    render(); 
    updateForm.style.display="flex";
    
}
)  





//EDIT
//hiện trang của nút EDIT

function handleEdit(index) {
    let data = JSON.parse(localStorage.getItem("listWord"));
    
    let editWord = document.getElementById("editWord");
    let inputWord = document.getElementById("edit-word");
    let inputMeaning = document.getElementById("edit-meaning");
    let inputCategory = document.getElementById("edit-category");
    

    inputWord.value = data[index].word;
    inputMeaning.value = data[index].meaning;
    inputCategory.value = data[index].category;

    currentIndex = index;

    editWord.style.display = "flex";
}
//nút X
let buttonEditX = document.getElementById("btnX")
buttonEditX.addEventListener("click",function(){
    let deleteWord = document.getElementById("editWord")
    deleteWord.style.display="none"
})
//nút cancel 
let buttonEditCancell = document.getElementById("btnCancell")
buttonEditCancell.addEventListener("click",function() {
    let outWord = document.getElementById("editWord")
    outWord.style.display="none"
})


//DELETE
//hiện trang delete và lưu vị trí của  nút
let currentIndex = -1;
function handleDelete(index){
    currentIndex=index

    let deleteWord = document.getElementById("delete-Word")
    
    deleteWord.style.display = "flex";
}
//tạo nút out trang 2 nút do getElement chỉ lấy 1
//nút X
let buttonX = document.getElementById("buttonX")
buttonX.addEventListener("click",function(){
    let deleteWord = document.getElementById("delete-Word")
    deleteWord.style.display="none"
})
//nút cancel 
let buttonCancell = document.getElementById("buttonCancell")
buttonCancell.addEventListener("click",function() {
    let deleteWord = document.getElementById("delete-Word")
    deleteWord.style.display="none"
})










let buttonCancel = document.getElementById("")
//update thẻ
let buttonAdd = document.getElementById("btn-update")
