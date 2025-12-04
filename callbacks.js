function gettingDetails(id,gettingSubjects){
    console.log('getting user details by userId',id)
    gettingSubjects({UserRoll:"678"})
};

function gettingSubjects(UserRoll,gettingMarks){
    console.log('Getting Subjects by roll number',UserRoll)
    gettingMarks({Subid:'eng-1'})
};

function gettingMarks(Subid){
    console.log('Getting subjects by Sub-id',Subid)    
}

gettingDetails('123',function (UserRoll){
    gettingSubjects(UserRoll,function(Subid){
        gettingMarks(Subid)
    })
})