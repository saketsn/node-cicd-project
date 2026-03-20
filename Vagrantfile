Vagrant.configure("2") do |config|
  # Use Ubuntu 22.04 LTS (Jammy Jellyfish)
  config.vm.box = "ubuntu/jammy64"

  # Networking: This gives your VM a static IP you can always reach
  config.vm.network "private_network", ip: "192.168.56.10"

  # Port Forwarding: Access Jenkins and Node.js from your Windows Browser
  config.vm.network "forwarded_port", guest: 8080, host: 8080 # Jenkins
  config.vm.network "forwarded_port", guest: 3000, host: 3000 # Node App

  # Resource Allocation: Enough RAM for Jenkins to run smoothly
  config.vm.provider "vmware_desktop" do |v|
    v.gui = false
    v.memory = "2048"
    v.cpus = 2
  end

  # Automation: This script runs automatically when the VM starts
  config.vm.provision "shell", inline: <<-SHELL
    sudo apt-get update
    sudo apt-get install -y docker.io
    sudo usermod -aG docker vagrant
  SHELL
end