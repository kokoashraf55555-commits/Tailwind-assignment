export async function getAllMeals() {
        try{
        const response = await 
        fetch("https://www.themealdb.com/api/json/v1/1/search.php?s= ")
        return response.json()
    }catch(error){
console.log(error);

    }
    
}


export async function getMealsCategory(name) {
        try{
        const response = await 
        fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
        return response.json()
    }catch(error){
console.log(error);

    }
    
}


export async function getMealsDetails(id) {
        try{
        const response = await 
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        return response.json()
    }catch(error){
console.log(error);

    }
    
}