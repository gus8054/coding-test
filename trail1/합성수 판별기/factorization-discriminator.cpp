#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int n;
    cin >> n;
    
    bool isC = false;
    for(int i = 2; i * i <= n; i++){
        if(n % i == 0){
            cout << "C";
            isC = true;
            break;
        }
    }
    if(!isC) cout << "N";
    
    
    return 0;
}