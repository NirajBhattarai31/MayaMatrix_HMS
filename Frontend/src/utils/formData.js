



const formElementAttribute1 = [
    {
        label: "First Name",
        lName: "fstName",
        lType: 'text',
        lHasErrorMessage: true,
        isRequired: true
    },
    {
        label: "Middle Name",
        lName: "mdlName",
        lType: 'text',
        lHasErrorMessage: false,
        isRequired: false
    },
    {
        label: "Last Name",
        lName: "lstName",
        lType: 'text',
        lHasErrorMessage: true,
        isRequired: true
    },
    {
        label: "Alias",
        lName: "alias",
        lType: 'text',
        lHasErrorMessage: false,
        isRequired: false
    },
    {
        label: "Phone Number",
        lName: "phone_num",
        lType: 'text',
        lHasErrorMessage: true,
        isRequired: true
    },
    {
        label: "Gender",
        lName: "guestGender",
        lHasErrorMessage: true,
        isRequired: true,
        lOther:
            [{

                oName: 'male',
                oLabel: 'Male'
            },
            {
                oName: 'female',
                oLabel: 'Female',

            },
            {
                oName: 'others',
                oLabel: 'Others'
            }
            ]

        ,
    },
    {
        label: "Email",
        lName: "guestEmail",
        lHasErrorMessage: true,
        lType: 'text',
        isRequired: false

    },
    {
        label: "Nationality",
        lName: "guestNation",
        lHasErrorMessage: true,
        lType: 'text',
        isRequired: true

    },
    {
        label: "Address",
        lName: "guestAddress",
        lType: 'text',
        lHasErrorMessage: true,
        isRequired: true

    },

    {
        label: "Province",
        lName: "guestProvince",
        lHasErrorMessage: false,
        isRequired: false,
        selectable: true,

    },
    {
        label: "District",
        lName: "guestDistrict",
        lHasErrorMessage: false, 
        selectable: true,
        isRequired: false,

    },
    {
        label: "Local Level",
        lName: "guestLocal",
        lHasErrorMessage: false,
        selectable: true,
        isRequired: false

    },
    {
        label: "Ward Number",
        lName: "guestWard",
        lHasErrorMessage: false,
        lType: 'number',
        isRequired: false

    }
]

const formElementAttribute2 = [
    {
        label: "Id Type",
        lName: "guestIdtype",
        selectable:true,
        lHasErrorMessage:true,
        isRequired:true,
        
    },
    {
        label: "Id no",
        lName: "guestIdno",
        lType: 'text',
        lHasErrorMessage: true,
        isRequired: true
    },

    {
        label: "ID Document",
        lName: "guestDocument",
        accept: ".jpg, .jpeg, .png, .gif",
        lType: 'file',
        lHasErrorMessage: true,
        isRequired: true
    },




]
const formElementAttribute3 = [{
    label: "Coming From",
    lName: "coming_from",
    lType: "text",
    lHasErrorMessage: true,
    isRequired: true
},
{
    label: "Purpose of Stay",
    lName: "purpose_of_stay",
    lType: "text",
    lHasErrorMessage: true,
    isRequired: true
},
{
    label: "Pax",
    lName: "guestPax",
    lType: "number",
    lHasErrorMessage: true,
    isRequired: true
},
{

    label: "Duration",
    lName: "guestDuration",
    lType: "number",
    isRequired: true,
    lHasErrorMessage: true
},
{
    label: "Choose Room",
    lName: "guestRoom",
    lType: "text",
    disabled: true,
},
{
    label: "Room Rate",
    lName: "guestRate",
    lType: "number",
    lHasErrorMessage: true,
    isRequired: true



},
{
    label: "Advance Rs",
    lName: "advance",
    lType: "number",
    lHasErrorMessage: true
}

]



export {formElementAttribute1, formElementAttribute2, formElementAttribute3 }