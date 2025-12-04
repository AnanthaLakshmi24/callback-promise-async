function gettingDetails(id){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            resolve({UserRoll:'321'});
        },1000);
        
    })
}

function gettingSubjects(UserRoll){
    return new Promise((resolve,reject)=>{
         setTimeout(()=>{
            resolve({subid:'eng-1'})
        },1000);        
    })
}

function gettingMarks(Subid){
    return new Promise((resolve,reject)=>{
       setTimeout(()=>{
           resolve('Getting subjects by Sub-id',Subid);
        },1000);  
    })    
}

const myfun = async() =>{
    console.log('abc')
    const res1 = await gettingDetails('123')
    console.log(res1)
    const res2 = await gettingSubjects(res1.UserRoll)
    console.log(res2)
    const res3 = await gettingMarks(res2.Subid)
    console.log(res3)
    //console.log('xyz)
    
}

myfun()