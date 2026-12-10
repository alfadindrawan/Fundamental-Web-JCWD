console.log("Coba caraku");

    const kalimatArr = [
        "alice and bob love leetcode",
      "i think so too",
      "this is great thanks very",
    ]

    const kata = kalimatArr.map(item =>  {
       return item.split(" ").length
    })

    const jumlahKata = Math.max(...kata)
    
    // console.log(`jumlah terbanyak: ${jumlahKata}`)
    console.log(`jumlah kata per index: ${kata[0]}`);

    // const hitungKata = arr => arr.map(item => item.trim().split(/\s+/).length);

    


