// the download cv function
function downloadCV() {
    const link = document.createElement("a"); // make "link" a const that makes it into a link
    link.href = "assets/Hugh_Van_Tran_CV.pdf"; // find the file
    link.download = "Hugh_Van_Tran_CV.pdf"; // the CV file name when downloaded
    link.click();

    // writes this message into the console when the cv file
    console.log("Downloaded Hugh's CV file");
}



// the download devops cert function
function downloadDevops() {
    const link = document.createElement("a"); // make "link" a const that makes it into a link
    link.href = "assets/devops.pdf"; // find the file
    link.download = "Hugh_Van_Tran_DevOps.pdf"; // the CV file name when downloaded
    link.click();

    // writes this message into the console when the DevOps Learning Plan cert file
    console.log("Downloaded Hugh's DevOps Learning Plan cert file");
}