# frozen_string_literal: true

require 'rake'

desc 'Validate EN/VI YAML content and compile typed TypeScript data module'
task :content do
  ruby File.expand_path('ruby/build_content.rb', __dir__)
end

desc 'Run TypeScript typecheck and production Vite build'
task build: :content do
  sh 'npm run build'
end

desc 'Build portfolio and deploy to Firebase Hosting'
task deploy: :build do
  sh 'firebase deploy --only hosting'
end

task default: :content

