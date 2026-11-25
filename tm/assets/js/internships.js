(function () {
  'use strict';

  var form = document.getElementById('internshipForm');
  var domainSelect = document.getElementById('appDomain');
  var done = document.getElementById('applicationDone');
  var reopen = document.getElementById('reopenApplicationEmail');
  var emailUrl = '';
  var domains = {
    'python-developer': 'Python Developer',
    cybersecurity: 'Cybersecurity',
    'ui-ux-design': 'UI/UX Design',
    'ai-ml-data': 'AI, ML & Data',
    'data-analyst-business-intelligence': 'Data Analyst / Business Intelligence Intern',
    'cloud-devops': 'Cloud & DevOps Intern',
    'robotics-mechatronics': 'Robotics & Mechatronics Intern',
    'embedded-systems-firmware': 'Embedded Systems & Firmware Intern',
    'manufacturing-production-quality': 'Manufacturing / Production Quality Intern'
  };
  var requestedDomain = new URLSearchParams(window.location.search).get('domain');

  if (requestedDomain && domains[requestedDomain]) domainSelect.value = requestedDomain;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var domain = domains[domainSelect.value];
    var message = form.elements.message.value.trim();
    var subject = 'Internship application — ' + domain + ' — ' + name;
    var body = 'Internship domain: ' + domain + '\nName: ' + name + '\nEmail: ' + email + '\n\nAbout me:\n' + message;

    emailUrl = 'mailto:connect@techmagpies.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    reopen.href = emailUrl;
    window.location.href = emailUrl;
    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
})();
