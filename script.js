const myLibrary = [];

function Book(name,author,num_pages,read) {
    this.name=name;
    this.author=author;
    this.num_pages= num_pages;
    this.read=read;
    this.id=crypto.randomUUID();
}

function addBookToLibrary(name,author,num_pages,read) {
    newBook=new Book(name,author,num_pages,read);
    myLibrary.push(newBook);
}

addBookToLibrary("The Hobbit","J.R.R. Tolkien",310,0);
addBookToLibrary("Wings of Fire","A.P.J Abdul Kalam",296,1);


const gridContainer = document.getElementById('grid-container');
const addCardBtn = document.getElementById('add-card-btn');


function addCard(name,author,num_pages,read,bookID) {

    
    const newCard = document.createElement('div');

    
    newCard.classList.add('card');

    readStatus=(read==1)?"Read":"Not Read";

    newCard.dataset.bookID=bookID;

    
    newCard.innerHTML = `
        <h3>${name}</h3>
        <h2>- ${author}</h2>
        <h2>${num_pages}</h2>
        <div>
            <button class="read-status">${readStatus}</button>
            <button class="delete">Delete</button>
        </div>
    `;

    
    gridContainer.append(newCard);
}

function display(){
    gridContainer.innerHTML='';
    for(const book of myLibrary){
        addCard(book.name,book.author,book.num_pages,book.read,book.id);
    }
};

display();


const showDialogBtn = document.getElementById('add-card-btn');


const bookDialog = document.getElementById('add-book-dialog');


const bookForm = document.getElementById('add-book-form');


const cancelBtn = document.getElementById('cancel-btn');





showDialogBtn.addEventListener('click', () => {
  bookDialog.showModal(); 
});


cancelBtn.addEventListener('click', () => {
  bookDialog.close(); 
});


bookForm.addEventListener('submit', (event) => {
  
  event.preventDefault();

  
  const name = document.getElementById('book-name').value;
  const author = document.getElementById('author-name').value;
  const numPages = document.getElementById('num-pages').value;
  
  
  const hasRead = document.getElementById('read-status').checked;
  
  
  const readStatus = hasRead ? 1 : 0;

  

  
  bookDialog.close();
  bookForm.reset();
    addBookToLibrary(name,author,numPages,readStatus);

  display();
});

gridContainer.addEventListener('click',(event)=>{
    if(event.target.classList.contains('read-status')){
        const clickedCard=event.target.closest('.card');
        const bookID=clickedCard.dataset.bookID;
        const book = myLibrary.find(book => book.id === bookID);

        if (book) {
            

            
            book.read = (book.read == 1) ? 0 : 1; 

            
            event.target.textContent = (book.read == 1) ? "Read" : "Not Read";
        }
    }
})

gridContainer.addEventListener('click',(event)=>{
    if(event.target.classList.contains('delete')){
        const clickedCard=event.target.closest('.card');
        const bookID=clickedCard.dataset.bookID;
        const bookindex=myLibrary.findIndex(book=> book.id === bookID);
        if(bookindex>-1){
            myLibrary.splice(bookindex,1);
            display();
        }
    }
})




