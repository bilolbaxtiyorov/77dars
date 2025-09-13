f(newVall==='a-z') {
    let sort =products.slice().sort((a,b) => a.title.triim().localeCompare(b.title.trim()))
    render(sort)
}else if(newVall==='z-a') {
    let newArray=products.slice().sort((a,b)=>b.title.localeCompare(a.title))
    render(newArray)
}
