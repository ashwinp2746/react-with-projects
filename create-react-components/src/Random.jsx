function Random(){
    var no = Math.random() * 100;

    return(
        <p style={{'background' : 'red'}}>
            Random Number : {Math.round(no)}
        </p>
    )
}

export default Random;