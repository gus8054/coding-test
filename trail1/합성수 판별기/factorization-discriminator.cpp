#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int n;
    cin >> n;
    if(n % 2 == 0) cout << "C";
    else{
        bool isN = false;
        for(int i = 3; i * i <= n; i += 2){
            if(n % i == 0){
                cout << "C";
                isN = true;
                break;
            }
        }
        if(!isN) cout << "N";
    }
    
    return 0;
}