async function fetchVisitors() {
    const { data, error } = await window.supabaseClient
        .from('visitors')
        .select('*')
        .order('entry_time', { ascending: false });

    if (error) {
        console.error('Error fetching data:', error);
        return;
    }
    
    renderDashboard(data);
}

function renderDashboard(visitors) {
    const logBody = document.getElementById('log-body');
    const now = new Date();
    logBody.innerHTML = '';

    // Calculate Statistics
    const today = new Date().toLocaleDateString();
    const totalToday = visitors.filter(v => new Date(v.entry_time).toLocaleDateString() === today).length;
    const inside = visitors.filter(v => v.status === 'Inside').length;
    const exceeded = visitors.filter(v => v.status === 'Inside' && new Date(v.expected_exit) < now).length;
    
    // Frequent Visitors (logic: more than 2 visits)
    const phoneCounts = visitors.reduce((acc, v) => {
        acc[v.phone] = (acc[v.phone] || 0) + 1;
        return acc;
    }, {});
    const frequent = Object.values(phoneCounts).filter(count => count > 1).length;

    // Update UI Stats
    document.getElementById('total-count').innerText = totalToday;
    document.getElementById('inside-count').innerText = inside;
    document.getElementById('exceeded-count').innerText = exceeded;
    document.getElementById('frequent-count').innerText = frequent;

    // Render Table
    visitors.forEach(v => {
        const row = document.createElement('tr');
        const entryDate = new Date(v.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const exitDate = new Date(v.expected_exit).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        row.innerHTML = `
            <td><strong>${v.name}</strong><br><small>${v.host_name} (${v.department})</small></td>
            <td>${v.phone}</td>
            <td>${v.purpose}</td>
            <td>${entryDate}</td>
            <td>${exitDate}</td>
            <td><span class="badge ${v.status === 'Inside' ? 'badge-inside' : 'badge-exited'}">${v.status}</span></td>
            <td>
                ${v.status === 'Inside' ? 
                    `<button class="exit-btn" onclick="markAsExited('${v.id}')">Exit</button>` : 
                    '<span class="text-muted">Completed</span>'}
            </td>
        `;
        logBody.appendChild(row);
    });
}

// 6. Exit Button Functionality
async function markAsExited(visitorId) {
    const { error } = await window.supabaseClient
        .from('visitors')
        .update({ status: 'Exited' })
        .eq('id', visitorId);

    if (error) {
        alert('Update failed');
    } else {
        fetchVisitors(); // Refresh UI
    }
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    fetchVisitors();
    // Refresh every 30 seconds for real-time feel
    setInterval(fetchVisitors, 30000);
});