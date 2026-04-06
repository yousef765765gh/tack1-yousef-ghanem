// Class Book

class Book {

#title:string
#author:string
#category:string
#isAvailable:boolean

constructor(title:string, author:string, category:string, isAvailable=true){
    this.#title = title
    this.#author = author
    this.#category = category
    this.#isAvailable = isAvailable
}

// getters
getTitle(){ return this.#title }
getAuthor(){ return this.#author }
getCategory(){ return this.#category }
getAvailability(){ return this.#isAvailable }

toggleAvailability(){
this.#isAvailable = !this.#isAvailable
}

displayInfo(){
    return `
    <h3>${this.getTitle()}</h3>
    <p>${this.getAuthor()}</p>
    <p>${this.getCategory()}</p>
    `
    }
}


// ReferenceBook


class ReferenceBook extends Book {

#locationCode:string

constructor(title:string, author:string, category:string, locationCode:string, isAvailable=true){
super(title,author,category,isAvailable)
this.#locationCode = locationCode
}

displayInfo(){

return `
<h3>${this.getTitle()}</h3>
<p>${this.getAuthor()}</p>
<p>${this.getCategory()}</p>

<button class="details-btn">Show Location...</button>

<p class="location" style="display:none;">
Location: ${this.#locationCode}
</p>
`

}
getLocationCode(){
        return this.#locationCode
    }
}

// Class Library

class Library{

    #books:Book[] = []

    addBook(book:Book){
        this.#books.push(book)
    }

    removeBook(title:string){
        this.#books = this.#books.filter(b => b.getTitle() !== title)
    }

    searchBooks(keyword:string){

        return this.#books.filter(book =>
            book.getTitle().toLowerCase().includes(keyword.toLowerCase()) ||
            book.getAuthor().toLowerCase().includes(keyword.toLowerCase())
        )
    }

    filterByCategory(category:string){
        if(category === "all") return this.#books

        return this.#books.filter(book =>
            book.getCategory() === category
        )
    }

    toggleAvailability(title:string){
    const book = this.#books.find(b => b.getTitle() === title)
    if(book) book.toggleAvailability()
    }

    getBooks(){
        return this.#books
    }

}


// إنشاء المكتبة
interface StoredBook {
    title: string
    author: string
    category: string
    isAvailable: boolean
    locationCode?: string
}

let library = new Library()

const savedData = localStorage.getItem("libraryData")
if(savedData){

    const arr: StoredBook[] = JSON.parse(savedData)
    arr.forEach((b)=>{
        if(b.locationCode){
            library.addBook(
                new ReferenceBook(
                    b.title,
                    b.author,
                    b.category,
                    b.locationCode,
                    b.isAvailable
                )
            )
        } else {
            library.addBook(
                new Book(
                    b.title,
                    b.author,
                    b.category,
                    b.isAvailable
                )
            )
        }
    })
} else {
    // البيانات الافتراضية
    library.addBook(new Book("Clean Code","Robert Martin","Programming"))
    library.addBook(new Book("Physics Basics","Albert Newton","Science"))
    library.addBook(new ReferenceBook("World History","John Smith","History","Shelf A3"))
}

function saveLibrary(){
    const booksToSave = library.getBooks().map(book=>{
        if(book instanceof ReferenceBook){
            return {
                title: book.getTitle(),
                author: book.getAuthor(),
                category: book.getCategory(),
                locationCode: book.getLocationCode(),
                isAvailable: book.getAvailability()
            }
        } else {
            return {
                title: book.getTitle(),
                author: book.getAuthor(),
                category: book.getCategory(),
                isAvailable: book.getAvailability()
            }
        }
    })
    localStorage.setItem("libraryData", JSON.stringify(booksToSave))
}

// عرض الكتب

const container = document.getElementById("booksContainer") as HTMLElement | null

function renderBooks(books:Book[]){

    if(!container) return
        container.innerHTML=""

        books.forEach(book => {

        const card = document.createElement("div")
        card.className="card"
        card.setAttribute("data-title", book.getTitle()); 
        card.innerHTML = `
        ${book.displayInfo()}
        ${book.getAvailability() 
            ? '<p class="available">Available</p>' 
            : '<p class="notavailable">Not Available</p>'}
        `
//زر عرض الموقع
    const detailsBtn = card.querySelector(".details-btn")

    if(detailsBtn){

        detailsBtn.addEventListener("click",()=>{

            const location = card.querySelector(".location") as HTMLElement

            if(location.style.display === "none"){
                location.style.display = "block"
            }else{
                location.style.display = "none"
            }
        })
}
container.appendChild(card)

})

}
renderBooks(library.getBooks())

// البحث

const searchInput = document.getElementById("searchInput") as HTMLInputElement | null;

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const results = library.searchBooks(searchInput.value);
        renderBooks(results);
    })
}
// الفلترة

const categoryFilter = document.getElementById("categoryFilter") as HTMLSelectElement | null;

if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {
        const results = library.filterByCategory(categoryFilter.value);
        renderBooks(results);
    });
}