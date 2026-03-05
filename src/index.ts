//import * as readline from "readline";
//
//class NombreSuma {
//
//    private rl: readline.Interface;
//
//    constructor() {
//        this.rl = readline.createInterface({
//            input: process.stdin,
//            output: process.stdout
//        });
//    }
//
//    public iniciar(): void {
//        this.rl.question("Ingresa tu nombre: ", (nombre) => {
//            console.log("Hola " + nombre);
//            this.rl.close();
//        });
//    }
//}
//
//const app = new NombreSuma();
//app.iniciar();

//import { stdout } from "process";
//import * as readline from "readline";
//class suma{
//    private rl:readline.Interface;
//    constructor(){
//        this.rl = readline.createInterface({
//            input:process.stdin,
//            output:stdout
//        });
//    }
//    public iniciar():void{
//        this.rl.question("Ingrese un  umero cualquiera ;:",(numero)=>{
//            this.rl.question("Ingrese otro numero cualquiera: ",(Onumero)=>{
//                this.rl.close();
//           
//            let result = Number(this.numero) + Number(Onumero)
//      });
//               })
//    }
//}
//const calculo =new suma();

//import * as readline from "readline";
//
//class suma {
//    private rl: readline.Interface;
//    private numero1:number
//    private numero2:number
//    constructor(){
//this.rl = readline.createInterface({
//    input:process.stdin,
//    output:process.stdout
//});
//this.numero1=0
//this.numero2=0
//
//    }
//    public iniciar():void{
//        this.rl.question("Ingrese un numero por favor ",(num1)=>{
//            this.numero1=parseInt(num1)
//        this.rl.question("Ingrese otro numero cualquiera ",(num2)=>{
//            this.numero2=parseInt(num2)
//            const result = this.numero1+this.numero2
//            console.log("El resultado de la suma es de ",result)
//            this.rl.close();
//
//        })
//        })
//    }
//}
//const app = new suma();
//app.iniciar();
//import { stdin, stdout } from "process";
//import * as readline from "readline"
//
//class tienda {
//    private rl:readline.Interface;
//    private precio:number
//    private cantidad:number
//    private producto:string
//    constructor(){
//        this.rl=readline.createInterface({
//            input:stdin,
//            output:stdout
//        });
//        this.precio=0
//        this.cantidad=0
//        this.producto=""
//    }
//    public iniciar():void{
//        this.rl.question("Ingrese el producto ",(producto)=>{
//            this.producto=(producto)
//            this.rl.question("Ingrese el precio de el producto ",(precio)=>{
//                this.precio=parseInt(precio);
//                this.rl.question("Ingrece la cantidad de producto",(cantidad)=>{
//                    this.cantidad=parseInt(cantidad);
//                    const total= this.cantidad * this.precio
//                    console.log("El total a pagar es de ",total);
//                    console.log("Ustede lleva",cantidad +producto,"s")
//                    this.rl.close();
//                })
//            })
//        })
//    }
//
//}
//const app = new tienda();
//app.iniciar();
//import { parse } from "path";
//import { stdin, stdout } from "process";
//import * as readline from "readline"
//
//class nota{
//    private rl:readline.Interface;
//    private nota1:number;
//    private nota2:number;
//    private nota3:number;
//    constructor(){
//        this.rl=readline.createInterface({
//            input:stdin,
//            output:stdout
//        });
//        this.nota1=0
//        this.nota2=0
//        this.nota3=0
//    }
//    public iniciar():void{
//        this.rl.question("Ingrese la nota de su primer computo",(nota1=>{
//            this.nota1=parseInt(nota1);
//        this,this.rl.question("Ingrese la nota de su segundo computo",(nota2)=>{
//            this.nota2=parseInt(nota2);
//            this.rl.question("Ingrese la nota de su tercer computo",(nota3=>{
//                this.nota3=parseInt(nota3)
//                const promedio =Number(nota1+nota2+nota3)/3
//                if (promedio>=6){
//                console.log("Felicidades usted aprobo el curso. Su promedio es de ",promedio)
//                 }else{
//                    console.log("Lo semtimos pero usted dejo el cuerso")
//                 };
//                 this.rl.close();
//            }));
//        });
//        }));
//    }
//}
//const app = new nota();
//app.iniciar();

//import { parse } from "path";
//import { stdin, stdout } from "process";
//import * as readline from "readline"
//class banco{
//    private rl:readline.Interface
//    private nombre:string;
//    private saldo:number;
//    private depositar:number;
//    private consultar:number;
//    private retirar:number;
//    constructor(){
//        this.rl=readline.createInterface({
//            input: process.stdin,
//            output:process.stdout
//        });
//        this.nombre=""
//        this.depositar=0
//        this.consultar=0
//        this.retirar=0
//        this.saldo=0
//    }
//    public iniciar():void{
//        this.rl.question("Ingrese su Primer nombre",(nombre)=>{
//            this.nombre=nombre;
//            this.rl.question("Ingrese su saldo",(saldo)=>{
//                this.saldo=parseInt(saldo);
//                this.rl.question("Elija una opcion ",(op)=>{
//                    let opcion: number=parseInt(op)
//                    switch(opcion){
//                        case 1:
//                            this.rl.question("Ingrese el monto por depositar",(depositar)=>{
//                                this.depositar=parseInt(depositar);
//                            })
//                            let totaldepositado = saldo+this.depositar;
//                            console.log("Ahora su saldo es de ",+totaldepositado);
//                            break;
//
//                            case 2:
//                                this.rl.question("Ingrese la cantidad a retirar",(retirar)=>{
//                                    this.retirar=parseInt(retirar);
//                                     })
//                                    let totalretirado = this.saldo-this.retirar
//                                    console.log("Ahora su saldo es de,"+totalretirado);
//                                    break;
//
//                             case 3:
//                             console.log("Su saldo es de ",+saldo); 
//                             break;
//                             
//                             default:
//                                console.log("Opcion no valida");
//                               
//                    }
//                })
//                
//            })
//        })
//    }
//}
//const app = new banco();
//app.iniciar();


import { time } from "console"
import { stdin, stdout } from "process"
import * as readline from "readline"
class calculadora{
    private rl:readline.Interface
    private numero1:number
    private numero2:number
    private op:number
    constructor(numero1:number,numero2:number,op:number){
        this.rl=readline.createInterface({
            input:process.stdin,
            output:process.stdout
        });
        this.numero1=0;
        this.numero2=0;
        this.op=0;
    }
    public iniciar():void{
        this.rl.question("Ingrese el primer numero",(numero1)=>{
            this.numero1=parseInt(numero1)
            this.rl.question("Ingrese el seguno numero ",(numero2)=>{
                this.numero2=parseInt(numero2)
                this.rl.question("Elija una opcion",(op)=>{
                    switch(op){
                        case "1":
                            let results = this.numero1+this.numero2
                            console.log("El resultado es de ",(results));
                            break;

                        case "2":
                            let resultm = this.numero1*this.numero2
                            console.log("Su resultado es de",(resultm));
                            break;

                        case "3":
                            let resultr = this.numero1-this.numero2
                            console.log("Su resultado ",(resultr));
                            break;

                        case "4":
                            let resultd = this.numero1/this.numero2
                            console.log("Su resltado es de ",resultd)
                            break;   
                            
                        default:
                            console.log("Opcion invalida")
                            break;
                            
                            

                    }
                    this.rl.close();

                   
                    
                    
                })
            })
        })
    }
   
    
}
const app = new calculadora(0,0,0);
app.iniciar();





//Aca ya estan los cambios de el archivo



