export interface User {
    name: string;
    token: string;
    type: string;
    contactID: string;
}

export interface WhitelistContact {
    name: string;
    type: string;
    internalCommsID: string;
    internalEmail: string;
}

export interface FindStringContact {
    Name: string;
    Type: string;
    contactID: string;
}

export interface FindStringLocation {
    Name: string;
    locationID: string;
}

export interface Feeling {
    ID: string;
    Name: string;
    URL: string;
    Emoji: string;
    active: boolean;
}

export interface Going {
    ID: string;
    Name: string;
}

export interface Tip {
    ID: string;
    Name: string;
    Emoji: string;
    active: boolean;
    displayOrder: number;
}

export interface Location {
    locationID: string;
    locationName: string;
}

export interface IncidentTip {
    incidentID: string;
    studentName: string;
    level: string;
    description: string;
    secret: string;
    who: string;
    where: string;
    location: string;
    enteredDate: string;
    enteredTime: string;
    closedDate: string;
    closedTime: string;
}

export interface IncidentReport {
    IncidentID: string;
    studentName: string;
    feeling: string;
    level: string;
    going: string;
    text: string;
    location: string;
    enteredDate: string;
    enteredTime: string;
    closedDate: string;
    closedTime: string;
}
