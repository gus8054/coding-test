#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    bool isFound = false;
    for(int i = a; i <= b; i++){
        if(1920 % i == 0 && 2880 % i == 0){
            isFound = true;
            break;
        }
    }
    if(isFound) cout << 1;
    else cout << 0;
    return 0;
}