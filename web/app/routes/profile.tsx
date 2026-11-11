import { useState } from "react";

// The attribute tiles and visibility options from the prototype (page 1).
const ATTRIBUTES = [
    "Culinary",
    "Educator",
    "Growing",
    "Advocacy/Activist",
    "Food Provider",
    "Tools/Supplier",
    "Neighbor",
];
const RADIUS_OPTIONS = ["0.5 mi", "1 mi", "3 mi", "10 mi", "None"];

export default function ProfilePage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [crossSections, setCrossSections] = useState("");
    const [skills, setSkills] = useState<string[]>([]);
    const [newSkill, setNewSkill] = useState("");
    const [attributes, setAttributes] = useState<string[]>([]);
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    const [contact, setContact] = useState("");
    const [notification, setNotification] = useState("");
    const [radius, setRadius] = useState("1 mi");

    function addSkill() {
        const skill = newSkill.trim();
        if (skill && !skills.includes(skill)) setSkills([...skills, skill]);
        setNewSkill("");
    }

    // Remove a skill: keep every skill except the one that was clicked.
    function removeSkill(skillToRemove: string) {
        setSkills(skills.filter((skill) => skill !== skillToRemove));
    }

    function toggleAttribute(attr: string) {
        setAttributes(
            attributes.includes(attr)
                ? attributes.filter((a) => a !== attr)
                : [...attributes, attr]
        );
    }

    // Shared styles so every field looks the same.
    const labelClass = "block text-sm uppercase text-forest";
    const inputClass = "border border-forest bg-white w-full p-3 mt-1";

    // Creating the profile page for users of SankofaPower after LogIn
    return (
        <div>
            <header className="flex justify-between items-center px-6 py-4 bg-forest">
                <div className="border border-cream text-cream px-4 py-2 font-bold">SANKOFAPOWER</div>
                <button className="border border-cream text-cream px-4 py-2 hover:bg-cream hover:text-forest">Log In</button>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-8 space-y-6">
                <h1 className="text-2xl font-bold text-forest">Create your profile</h1>

                <label className={labelClass}>Name (individual or institution)
                    <input type="text" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
                </label>

                <label className={labelClass}>Description - <span className="normal-case">What do you do?</span>
                    <input type="text" className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} />
                </label>

                {/* SKILLS: type a skill, press Enter or "+ Add skill", it shows as a chip */}
                <div>
                    <p className={labelClass}>Skills / Credentials</p>
                    <div className="border border-forest bg-white p-3 mt-1 flex flex-wrap items-center gap-2">
                        {skills.map((skill) => (
                            <span key={skill} className="bg-forest text-cream pl-2 pr-1 py-1 text-sm flex items-center gap-1">
                                {skill}
                                <button
                                    type="button"
                                    onClick={() => removeSkill(skill)}
                                    aria-label={`Remove ${skill}`}
                                    className="px-1 hover:bg-cream hover:text-forest"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                        <input
                            type="text"
                            className="flex-1 min-w-32 outline-none"
                            placeholder="Type a skill"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    addSkill();
                                }
                            }}
                        />
                        <button type="button" className="text-sm text-forest" onClick={addSkill}>+ Add skill</button>
                    </div>
                </div>

                {/* ATTRIBUTES: a wrapping row of checkbox tiles */}
                <div>
                    <p className={labelClass}>Attributes</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                        {ATTRIBUTES.map((attr) => (
                            <label key={attr} className="border border-forest bg-white px-4 py-3 flex items-center gap-2 cursor-pointer has-checked:bg-forest has-checked:text-cream">
                                <input
                                    type="checkbox"
                                    className="accent-forest"
                                    checked={attributes.includes(attr)}
                                    onChange={() => toggleAttribute(attr)}
                                />
                                {attr}
                            </label>
                        ))}
                    </div>
                </div>

                {/* PHOTO: dashed square; clicking it opens the file picker */}
                <div>
                    <p className={labelClass}>Photo</p>
                    <label className="mt-1 w-44 h-44 border border-dashed border-forest bg-white text-forest flex items-center justify-center cursor-pointer overflow-hidden">
                        {photoUrl ? (
                            <img src={photoUrl} alt="Profile preview" className="w-full h-full object-cover" />
                        ) : (
                            "Upload"
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) setPhotoUrl(URL.createObjectURL(file));
                            }}
                        />
                    </label>
                </div>

                <label className={labelClass}>Cross streets <span className="normal-case">(for internal use only)</span>
                    <input type="text" className={inputClass} value={crossSections} onChange={(e) => setCrossSections(e.target.value)} />
                </label>

                <label className={labelClass}>Contact info <span className="normal-case">(phone / email / Instagram - visible on account)</span>
                    <input type="text" className={inputClass} value={contact} onChange={(e) => setContact(e.target.value)} />
                </label>

                <label className={labelClass}>Notification email / SMS
                    <input type="text" className={inputClass} value={notification} onChange={(e) => setNotification(e.target.value)} />
                </label>

                {/* VISIBILITY RADIUS: the selected option is filled black */}
                <div>
                    <p className={labelClass}>Privacy - Visibility radius</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                        {RADIUS_OPTIONS.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setRadius(option)}
                                className={
                                    "border border-forest px-6 py-2 " +
                                    (radius === option ? "bg-forest text-cream" : "bg-white text-forest")
                                }
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center pt-4">
                    <button type="button" className="bg-forest text-cream px-16 py-3 uppercase hover:opacity-90">
                        Create account
                    </button>
                </div>
            </main>
        </div>
    );
}
