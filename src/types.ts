
const x: number = 25;
const y:string = '30';
const res: string = x + y;

type ning = string & number;

type person = {
    name: string;
    age: number;
    birthdate: Date;
    IsMarried?: boolean;   //campo opcional
} | null;

//const personsample: person = null; PERSON NO PUEDE SER NULL
const personsample: person = {
    name: "John Doe",
    age: 30,
    birthdate: new Date('1993-01-01'),
};

//normalmente se utiliza interfaces para definir tipos de objetos
interface personInterface {
    name: string;
    age: number;
    birthdate: Date;
    IsMarried?: boolean;   //campo opcional
}       
const personInterfaceSample: personInterface = {
    name: "Jane Doe",
    age: 28,
    birthdate: new Date('1995-05-15'),
};

//herencia de interfaces, sirve para utilizar una interfaz en otro lugar o extenderla.
interface PersonExtendInterface extends personInterface {
    address: string;
}
const personExtendInterfaceSample: PersonExtendInterface = {
    name: "John Smith",
    age: 40,
    birthdate: new Date('1983-03-10'),
    address: "123 Main St, Anytown, USA"
};

//quitar campos de una interfaz
type personshortened = Omit < person, "age">;

//type partialPerson = Partial < person >; //hace todos los campos opcionales
type partialPerson = Partial < person >; //hace todos los campos opcionales

//type personpick = Pick < person, "name" | "age">; //elige los campos que quieres
type personNonNull = Exclude<person, null>;

interface personpick extends Pick<personNonNull, "birthdate"> {} //elige los campos que quieres

//asignar roles o variables a un tipo
enum userRole {
    ADMIN = "admin"
    , USER = "user"
    , GUEST = "guest" }

    interface user {
        name: string;
        role: userRole;
    }

    const userSample: user = {
        name: "Alice",
        role: userRole.ADMIN
    };  

    //asignar una funcion 
    type myfunction = (a: number, b: number) => number;

    const funcionsample: myfunction = (a, b) => {
        return a + b;
    }
    