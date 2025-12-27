var humens=[
    {
        fullname:'Ali',
        age:22,
        job:[],
        gender:'male',
        hascar:true

    },
    {
        
        fullname:'Sara',
        age:35,
        job:['teacher'],
        gender:'female',
        hascar:false
    }
];
var marriage=(humens[0].hascar||humens[1].hascar ) && (humens[0].job.length>0||humens[1].job.length>0) &&
 (humens[0].age>18 &&humens[1].age>18);

if(marrage){
    console.log('they can married')
}
else{
    console.log('they can not married')
}
