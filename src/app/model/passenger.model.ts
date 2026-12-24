export interface Ipassenger{
    id: number;
    fullname: string;
    checkIn: boolean;
    checkInDate: number | null;
    children: null | IpassChild[];

}

export interface IpassChild{
    name: string; age:number
}