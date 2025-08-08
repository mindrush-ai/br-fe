if [ "$CF_PAGES_BRANCH" == "dev" ]; then
  npm run build -- --mode production
else
  npm run build -- --mode staging
fi