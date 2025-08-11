const excelJS = require('exceljs');
const {test, expect} = require('@playwright/test');

/**
 * this function is used to write the data to excel file
 * @param {*} searchText 
 * @param {*} replacedText 
 * @param {*} filepath 
 */

async function writeExcelTest(searchText,replacedText,change,filepath) {
    //creating a js object to store the output
    //this object will be used to store the row and column number of the cell that contains the value "Apple"
    
    const workBook = new excelJS.Workbook();//create a new workbook
    await workBook.xlsx.readFile(filepath)
    const workSheet = workBook.getWorksheet('Sheet1'); //get the worksheet by name
    //read each value from the excel file
    const output = await readExcel(workSheet,searchText); //call the readExcel function to read the excel file
    const cell = workSheet.getCell(output.row,output.column+change.columnChange); //get the cell by row and column number of outout object
    cell.value = replacedText; //set the value of the cell
    await workBook.xlsx.writeFile(filepath) ;//write the changes to the excel file
    console.log(`Value of the cell is ${cell.value}`); //log the value of the cell
   

}

/**
 * this function reads the data from excel file 
 */

async function readExcel(workSheet,searchText) {
       //creating a js object to store the output
    //this object will be used to store the row and column number of the cell that contains the value "Apple"
    let output = {row:-1,column:-1};
     workSheet.eachRow((row, rowNumber) => 
    {
           row.eachCell((cell,colNumber) =>
            {
                if(cell.value === searchText){
                
                    console.log(rowNumber);
                    console.log(colNumber);
                    output.row = rowNumber;
                    output.column = colNumber;                
                }
            })
    })

    return output; //return the output object
}


//writeExcelTest("Rabbit",399,{rowChange:0, columnChange:2},'excelDemo/excelDownloadTest.xlsx');

test("@upload & download excel file", async ({browser})=>{

    //const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ acceptDownloads: true });
    const page = await context.newPage();
    const textSearch = "Mango"; //text to search in the excel file
    const updatedCost = "1999"; //updated cost to be written in the excel file
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise =  page.waitForEvent('download');//wait for the download event to be triggered
    await page.locator("button#downloadButton").click(); //click on the download button to download the excel file

    const download = await downloadPromise; //wait for the download to complete
    const filePath = await download.saveAs('C:/Users/ACER/Downloads/download.xlsx');
    console.log('Downloaded file path:', filePath);
   // await page.pause();
    await writeExcelTest(textSearch,updatedCost,{rowChange:0, columnChange:2},'C:/Users/ACER/Downloads/download.xlsx'); //call the writeExcelTest function to write the data to excel file
    await page.locator("#fileinput").click(); //upload the excel file
    await page.locator("#fileinput").setInputFiles("C:/Users/ACER/Downloads/download.xlsx"); //set the input files to the excel file
    const textLocator = await page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has: textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedCost); //verify that the updated cost is present in the excel file

    


})