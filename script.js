function showGrade(){
    let score = Number(userGrade.value)
    if (score >= 75 && score <=100){
        responce.innerHTML = 'Excellent (A1)'
    }    
    else if(score >= 70 && score <=74){
        responce.innerHTML = 'Very Good (B2)'
}
else if(score >= 65 && score <=69){
        responce.innerHTML = 'Good (B3)'
}
else if(score >= 60 && score <=64){
        responce.innerHTML = 'Credit (c4)'
}
else if(score >= 55 && score <=59){
        responce.innerHTML = 'Credit (c5)'
}
else if(score >= 50 && score <=54){
        responce.innerHTML = 'Credit (c6)'
}
else if(score >= 45 && score <=49){
        responce.innerHTML = 'Pass (D7)'
}
else if(score >= 40 && score <=44){
        responce.innerHTML = 'Pass ()E8'
}
else if(score >= 0 && score <=39){
        responce.innerHTML = 'Fail (F9)'
}
else(
    responce.innerHTML = 'Go and re-register your course and come back next year'
)
}