import mongoose, { model,Schema } from 'mongoose';

interface ISettings {
    // Define the properties of the settings document here
    // For example:
    // theme: string;
    // notificationsEnabled: boolean;
    ownerId : string; // Assuming each settings document is associated with a user 
    buisnessName : string;
    supportEmail : string;
    knowledge :string;
    
}
const settingsSchema = new Schema<ISettings>({
    ownerId:{
        type:String,
        required:true,
        unique:true,
    },
     buisnessName:{
        type:String,
        
    },
     supportEmail:{
        type:String,
        
    },
     knowledge:{
        type:String,
        
    }


},{timestamps:true})

const Settings = mongoose.models.Settings || model("Settings",settingsSchema);

export default Settings;