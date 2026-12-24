Pod::Spec.new do |s|
  s.name = 'Networking'
  s.version = "1.0.#{BUILD}"
  s.subspec 'Core' do |core|
    core.dependency 'Alamofire', '~> 5.8'
  end
end
