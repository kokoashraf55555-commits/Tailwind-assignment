export async function getAlCategories (){
    try{
        const response = await 
        fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
        return response.json()
    }catch(error){
console.log(error);

    }
}