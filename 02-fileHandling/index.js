
import {readFile , writeFile} from 'fs/promises'; 

const read_file = async (fileName)=>{
    const data = await readFile(fileName, 'utf-8');
    console.log(data);
}

read_file("sample.txt");


// create file

const create_file = async (fileName,content)=>{
    await writeFile(fileName,content);
    console.log("file creater successfully");
}


create_file('shaikh.py','this is python file');