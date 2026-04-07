function cekUmur(umur) {
    try {
        if (isNaN(umur)) {
            throw new Error("umur harus angka");
        }

        if (umur < 0) {
            throw new Error("umur tidak valid");
        }

        console.log("Umur :", umur);

    } catch (error) {
        console.log("Error:", error.message);
    }

    finally {
        console.log("selesai")
    }
}

cekUmur(10);