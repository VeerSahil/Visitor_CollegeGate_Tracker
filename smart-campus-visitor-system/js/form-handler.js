document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.querySelector('form');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // 1. Capture Form Data
            const formData = new FormData(registrationForm);
            
            // 2. Generate Times
            const entryTime = new Date();
            const expectedExit = new Date(entryTime.getTime() + (2 * 60 * 60 * 1000)); // 2 Hours later

            const visitorData = {
                name: formData.get('fullName'),
                phone: formData.get('phoneNumber'),
                id_proof_type: formData.get('idType'),
                id_proof_number: formData.get('idNumber'),
                purpose: formData.get('purpose'),
                host_type: formData.get('hostType'),
                host_name: formData.get('hostName'),
                department: formData.get('department'),
                entry_time: entryTime.toISOString(),
                expected_exit: expectedExit.toISOString(),
                status: 'Inside'
            };

            try {
                // 3. Insert into Supabase
                const { data, error } = await window.supabaseClient
                    .from('visitors')
                    .insert([visitorData])
                    .select();

                if (error) throw error;

                // 4. Redirect to purpose-specific success page
                const purposeMap = {
                    'Campus Visit': 'purpose/campus-visit.html',
                    'Placement Enquiry': 'purpose/placement-enquiry.html',
                    'Admission / Hostel Enquiry': 'purpose/admission-hostel.html',
                    'Hackathon / Event': 'purpose/hackathon-event.html'
                };

                const redirectPath = purposeMap[visitorData.purpose] || 'success.html';
                window.location.href = `${redirectPath}?name=${encodeURIComponent(visitorData.name)}`;

            } catch (error) {
                console.error('Error registering visitor:', error.message);
                alert('Registration failed. Please try again.');
            }
        });
    }
});