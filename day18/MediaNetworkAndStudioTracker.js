const slickLabel = [];

const slickRecords = [];


function addArtist(name){
    slickLabel.push({name: name, albums: []});
    return;
}

function addSong(title, artistName, duration, royaltyRate){
    slickRecords.push({artistName, title, duration, royaltyRate});
    return;
}

function addAlbum(artistName, albumName){
    for(let artist of slickLabel){
        if (artist["name"].toLowerCase() === artistName.toLowerCase()){
            artist.albums.push( {albumName: albumName, songs: []});
            return;
        }
    }
}

function addSongToAlbum( AlbumName, artistName, songTitle, ){
        let artist = slickLabel.find(a => a.name.toLowerCase() === artistName.toLowerCase());
        if(artist){
            let song = slickRecords.find(s => s.artistName.toLowerCase()=== artistName.toLowerCase() && s.title.toLowerCase() === songTitle.toLowerCase());
            if (song){
                let albums = artist["albums"];
                let album= albums.find(a=> a.albumName.toLowerCase()=== AlbumName.toLowerCase());
                    if (album){
                        album["songs"].push(song);
                        return;
                    }
            }
        }
}

function PrintAndCalculateTotalRoyatyPerArtist(){
    for(let artist of slickLabel){
        let totalRoyalty = 0;
        const artistName = artist.name;
        const albums = artist["albums"];
        for(let album of albums){
            const songs = album["songs"];
            totalRoyalty+= songs.reduce((sum, song) => sum + song["royaltyRate"], 0);
        }
        console.log(`\nArtist = ${artistName}\nTotal royalty= ${totalRoyalty}\n`);
    }
}

function PrintAndCalculateTotalRunTimeCatalogPerArtist(){
    for(let artist of slickLabel){
        let totalRunTime = 0;
        const artistName = artist.name;
        const albums = artist["albums"];
        for(let album of albums){
            const songs = album["songs"];
            totalRunTime += songs.reduce((sum, song) => sum + song["duration"], 0);
        }
        const mins =Math.floor(totalRunTime /60);
        const secs = totalRunTime % 60;
        console.log(`\nArtist = ${artistName}\nTotal Catalog Runtime= ${mins} mins ${secs} secs\n`);
    }
}
const DeveloperName ="teslim";
DeveloperName.toLowerCase()


   // 1. Add Artists
        addArtist("Wizkid");
        addArtist("Gunna");
        addArtist("21 Savage");

        // 2. Add Songs to slickRecords
        addSong("Beat of Life", "Wizkid", 240, 5000);
        addSong("Blessed", "Wizkid", 210, 10000);
        addSong("Money", "Wizkid", 180, 3000);
        addSong("Essence", "Wizkid", 250, 15000);

        addSong("Prevail", "Gunna", 200, 8000);
        addSong("Wunna", "Gunna", 190, 9500);

        addSong("A Lot", "21 Savage", 280, 20000);
        addSong("Redrum", "21 Savage", 260, 18000);

        // 3. Create Albums for Artists
        addAlbum("Wizkid", "Made in Lagos");
        addAlbum("Wizkid", "More Love Less Ego");
        addAlbum("Gunna", "Wunna");
        addAlbum("21 Savage", "I Am > I Was");

        // 4. Attach Songs to Albums
        addSongToAlbum("Made in Lagos", "Wizkid", "Beat of Life");
        addSongToAlbum("Made in Lagos", "Wizkid", "Blessed");
        addSongToAlbum("Made in Lagos", "Wizkid", "Essence");
        addSongToAlbum("More Love Less Ego", "Wizkid", "Money");

        addSongToAlbum("Wunna", "Gunna", "Prevail");
        addSongToAlbum("Wunna", "Gunna", "Wunna");

        addSongToAlbum("I Am > I Was", "21 Savage", "A Lot");
        addSongToAlbum("I Am > I Was", "21 Savage", "Redrum");

        // 5. Run calcuations
        PrintAndCalculateTotalRunTimeCatalogPerArtist();
        PrintAndCalculateTotalRoyatyPerArtist();